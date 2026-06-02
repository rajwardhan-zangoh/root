from datetime import timedelta
from typing import Any
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.api import deps
from app.core import security
from app.core.config import settings
from app.db.session import get_db
from app.models.user import User as UserModel
from app.models.item import Item as ItemModel
from app.models.file import File as FileModel
from app.schemas.user import User as UserSchema, UserCreate, UserLogin, UserStats, Token

router = APIRouter()


def format_size(bytes_num: int) -> str:
    if bytes_num == 0:
        return "0.0 B"
    for unit in ["B", "KB", "MB", "GB", "TB"]:
        if bytes_num < 1024.0:
            return f"{bytes_num:.1f} {unit}"
        bytes_num /= 1024.0
    return f"{bytes_num:.1f} PB"


@router.post("/register", response_model=UserSchema)
def register_user(user_in: UserCreate, db: Session = Depends(get_db)) -> Any:
    # Check if user exists
    user = db.query(UserModel).filter(UserModel.email == user_in.email).first()
    if user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="The user with this email already exists in the system.",
        )
    # Hash password
    hashed_password = security.get_password_hash(user_in.password)
    db_user = UserModel(
        email=user_in.email,
        hashed_password=hashed_password,
        full_name=user_in.full_name,
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user


@router.post("/login", response_model=Token)
def login_user(user_in: UserLogin, db: Session = Depends(get_db)) -> Any:
    user = db.query(UserModel).filter(UserModel.email == user_in.email).first()
    if not user or not security.verify_password(user_in.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Incorrect email or password",
        )
    elif not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Inactive user",
        )

    access_token_expires = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    return {
        "access_token": security.create_access_token(
            user.id, expires_delta=access_token_expires
        ),
        "token_type": "bearer",
    }


@router.get("/me", response_model=UserSchema)
def read_user_me(
    current_user: UserModel = Depends(deps.get_current_user),
) -> Any:
    return current_user


@router.get("/me/stats", response_model=UserStats)
def read_user_me_stats(
    db: Session = Depends(get_db),
    current_user: UserModel = Depends(deps.get_current_user),
) -> Any:
    total_items = (
        db.query(ItemModel).filter(ItemModel.owner_id == current_user.id).count()
    )
    total_files = (
        db.query(FileModel).filter(FileModel.owner_id == current_user.id).count()
    )
    # Storage sum in bytes
    files = db.query(FileModel).filter(FileModel.owner_id == current_user.id).all()
    storage_bytes = sum(f.size_bytes for f in files)

    return {
        "total_items": total_items,
        "total_files": total_files,
        "storage_used": format_size(storage_bytes),
    }
