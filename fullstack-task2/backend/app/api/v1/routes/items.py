from typing import Any, Optional
from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.api import deps
from app.db.session import get_db
from app.models.user import User as UserModel
from app.schemas.item import Item as ItemSchema, ItemCreate, ItemUpdate, PaginatedItems
from app.services.item_service import item_service

router = APIRouter()


@router.get("", response_model=PaginatedItems)
def read_items(
    db: Session = Depends(get_db),
    current_user: UserModel = Depends(deps.get_current_user),
    page: int = 1,
    limit: int = 20,
    search: Optional[str] = None,
    category: Optional[str] = None,
) -> Any:
    # Ensure page is at least 1
    if page < 1:
        page = 1
    # Ensure limit is positive
    if limit < 1:
        limit = 20

    items, total = item_service.get_items(
        db,
        owner_id=current_user.id,
        page=page,
        limit=limit,
        search=search,
        category=category,
    )

    # Calculate total pages
    pages = (total + limit - 1) // limit if total > 0 else 1

    return {"items": items, "total": total, "page": page, "pages": pages}


@router.post("", response_model=ItemSchema, status_code=status.HTTP_201_CREATED)
def create_item(
    *,
    db: Session = Depends(get_db),
    current_user: UserModel = Depends(deps.get_current_user),
    item_in: ItemCreate,
) -> Any:
    return item_service.create_item(db, obj_in=item_in, owner_id=current_user.id)


@router.get("/{id}", response_model=ItemSchema)
def read_item(
    *,
    db: Session = Depends(get_db),
    current_user: UserModel = Depends(deps.get_current_user),
    id: UUID,
) -> Any:
    item = item_service.get_item(db, id=id, owner_id=current_user.id)
    if not item:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Item not found"
        )
    return item


@router.put("/{id}", response_model=ItemSchema)
def update_item(
    *,
    db: Session = Depends(get_db),
    current_user: UserModel = Depends(deps.get_current_user),
    id: UUID,
    item_in: ItemUpdate,
) -> Any:
    item = item_service.update_item(
        db, id=id, obj_in=item_in, owner_id=current_user.id
    )
    if not item:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Item not found"
        )
    return item


@router.delete("/{id}")
def delete_item(
    *,
    db: Session = Depends(get_db),
    current_user: UserModel = Depends(deps.get_current_user),
    id: UUID,
) -> Any:
    success = item_service.delete_item(db, id=id, owner_id=current_user.id)
    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Item not found"
        )
    return {"success": True}
