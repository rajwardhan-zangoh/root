from fastapi import APIRouter
from app.api.v1.routes import health, task

api_router = APIRouter()

api_router.include_router(health.router, prefix="/health", tags=["health"])
api_router.include_router(task.router, prefix="/tasks", tags=["tasks"])
