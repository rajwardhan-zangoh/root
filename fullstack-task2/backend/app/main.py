from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.v1.api import api_router
from app.core.minio import init_minio


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Initialize MinIO buckets
    init_minio()
    yield


app = FastAPI(
    title="Enterprise Hub API",
    description="Backend API for Enterprise Hub Full Stack Application",
    version="1.0.0",
    lifespan=lifespan,
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health", tags=["health"])
def health_check():
    return {"status": "ok"}


app.include_router(api_router, prefix="/api/v1")
