from typing import Any, List
from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, status
from sqlalchemy.orm import Session
from app.api import deps
from app.db.session import get_db
from app.models.user import User as UserModel
from app.schemas.file import FileRecord, UploadResponse
from app.services.storage_service import storage_service

router = APIRouter()


@router.post("/upload", response_model=UploadResponse, status_code=status.HTTP_201_CREATED)
def upload_file(
    *,
    db: Session = Depends(get_db),
    current_user: UserModel = Depends(deps.get_current_user),
    file: UploadFile = File(...),
) -> Any:
    # Validate file size (max 10MB)
    # Check size by seeking
    file.file.seek(0, 2)
    size_bytes = file.file.tell()
    file.file.seek(0)

    if size_bytes > 10 * 1024 * 1024:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="File size exceeds maximum allowed limit of 10MB.",
        )

    # Perform upload via storage service
    db_file = storage_service.upload_file(
        db,
        file_data=file.file,
        filename=file.filename or "unnamed_file",
        size_bytes=size_bytes,
        mime_type=file.content_type or "application/octet-stream",
        owner_id=current_user.id,
    )

    # Generate presigned download URL to return immediately
    url = storage_service.get_presigned_download_url(
        db, id=db_file.id, owner_id=current_user.id
    )

    return {
        "id": db_file.id,
        "filename": db_file.filename,
        "object_key": db_file.object_key,
        "url": url or "",
    }


@router.get("", response_model=List[FileRecord])
def read_files(
    db: Session = Depends(get_db),
    current_user: UserModel = Depends(deps.get_current_user),
) -> Any:
    files = storage_service.get_files_by_owner(db, owner_id=current_user.id)
    
    # Optionally generate presigned URLs for listing
    for f in files:
        f.url = storage_service.get_presigned_download_url(
            db, id=f.id, owner_id=current_user.id
        )
        
    return files


@router.get("/{id}/download")
def download_file(
    *,
    db: Session = Depends(get_db),
    current_user: UserModel = Depends(deps.get_current_user),
    id: UUID,
) -> Any:
    url = storage_service.get_presigned_download_url(
        db, id=id, owner_id=current_user.id
    )
    if not url:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="File not found"
        )
    return {"url": url}


@router.delete("/{id}")
def delete_file(
    *,
    db: Session = Depends(get_db),
    current_user: UserModel = Depends(deps.get_current_user),
    id: UUID,
) -> Any:
    success = storage_service.delete_file(db, id=id, owner_id=current_user.id)
    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="File not found"
        )
    return {"success": True}
