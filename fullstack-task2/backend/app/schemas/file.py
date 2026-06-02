from datetime import datetime
from typing import Any, Optional
from uuid import UUID
from pydantic import BaseModel, model_validator


class FileRecord(BaseModel):
    id: UUID
    filename: str
    size: int
    mime_type: str
    created_at: datetime
    url: Optional[str] = None

    class Config:
        from_attributes = True

    @model_validator(mode="before")
    @classmethod
    def map_size(cls, data: Any) -> Any:
        if not isinstance(data, dict):
            # For SQLAlchemy ORM model objects
            try:
                data.size = data.size_bytes
            except AttributeError:
                pass
        else:
            if "size_bytes" in data and "size" not in data:
                data["size"] = data["size_bytes"]
        return data


class UploadResponse(BaseModel):
    id: UUID
    filename: str
    object_key: str
    url: str
