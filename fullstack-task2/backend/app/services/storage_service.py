import uuid
from datetime import timedelta
from typing import BinaryIO, List, Optional
from uuid import UUID
from sqlalchemy.orm import Session
from app.core.config import settings
from app.core.minio import minio_client
from app.models.file import File


class StorageService:

    def upload_file(
        self,
        db: Session,
        *,
        file_data: BinaryIO,
        filename: str,
        size_bytes: int,
        mime_type: str,
        owner_id: UUID
    ) -> File:
        # Generate a unique key for the MinIO object
        file_ext = filename.split(".")[-1] if "." in filename else ""
        object_key = f"{owner_id}/{uuid.uuid4()}"
        if file_ext:
            object_key = f"{object_key}.{file_ext}"

        # Upload the stream to MinIO
        minio_client.put_object(
            settings.MINIO_BUCKET_NAME,
            object_key,
            file_data,
            length=size_bytes,
            content_type=mime_type
        )

        # Create record in DB
        db_file = File(
            filename=filename,
            object_key=object_key,
            size_bytes=size_bytes,
            mime_type=mime_type,
            owner_id=owner_id
        )
        db.add(db_file)
        db.commit()
        db.refresh(db_file)

        return db_file

    def get_files_by_owner(self, db: Session, *, owner_id: UUID) -> List[File]:
        return db.query(File).filter(File.owner_id == owner_id).order_by(File.created_at.desc()).all()

    def get_file(self, db: Session, *, id: UUID, owner_id: UUID) -> Optional[File]:
        return db.query(File).filter(File.id == id, File.owner_id == owner_id).first()

    def get_presigned_download_url(self, db: Session, *, id: UUID, owner_id: UUID) -> Optional[str]:
        db_file = self.get_file(db, id=id, owner_id=owner_id)
        if not db_file:
            return None

        # Generate presigned GET URL valid for 5 minutes
        url = minio_client.presigned_get_object(
            settings.MINIO_BUCKET_NAME,
            db_file.object_key,
            expires=timedelta(minutes=5)
        )
        return url

    def delete_file(self, db: Session, *, id: UUID, owner_id: UUID) -> bool:
        db_file = self.get_file(db, id=id, owner_id=owner_id)
        if not db_file:
            return False

        # Remove from MinIO
        try:
            minio_client.remove_object(settings.MINIO_BUCKET_NAME, db_file.object_key)
        except Exception as e:
            # Continue deleting DB record even if MinIO object removal fails
            print(f"Error removing MinIO object: {e}")

        # Delete from DB
        db.delete(db_file)
        db.commit()
        return True


storage_service = StorageService()
