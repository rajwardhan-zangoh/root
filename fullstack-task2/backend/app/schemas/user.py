from typing import Optional
from uuid import UUID
from pydantic import BaseModel, EmailStr


class UserBase(BaseModel):
    email: EmailStr


class UserCreate(UserBase):
    password: str
    full_name: Optional[str] = None


class UserLogin(UserBase):
    password: str


class User(UserBase):
    id: UUID
    full_name: Optional[str] = None
    is_active: bool

    class Config:
        from_attributes = True


class UserStats(BaseModel):
    total_items: int
    total_files: int
    storage_used: str


class Token(BaseModel):
    access_token: str
    token_type: str


class TokenData(BaseModel):
    sub: Optional[str] = None
