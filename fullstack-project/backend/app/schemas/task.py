from datetime import datetime
from typing import Optional
from pydantic import BaseModel, ConfigDict, Field


# Shared properties
class TaskBase(BaseModel):
    title: Optional[str] = Field(None, min_length=1, max_length=100)
    description: Optional[str] = None
    completed: Optional[bool] = False
    due_date: Optional[datetime] = None


# Properties to receive on item creation
class TaskCreate(TaskBase):
    title: str = Field(..., min_length=1, max_length=100)


# Properties to receive on item update
class TaskUpdate(BaseModel):
    title: Optional[str] = Field(None, min_length=1, max_length=100)
    description: Optional[str] = None
    completed: Optional[bool] = None
    due_date: Optional[datetime] = None


# Properties shared by models in DB
class TaskInDBBase(TaskBase):
    id: int
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)


# Properties to return to client
class TaskResponse(TaskInDBBase):
    pass
