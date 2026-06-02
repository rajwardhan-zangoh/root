from minio import Minio
from app.core.config import settings

minio_client = Minio(
    settings.MINIO_ENDPOINT,
    access_key=settings.MINIO_ACCESS_KEY,
    secret_key=settings.MINIO_SECRET_KEY,
    secure=settings.MINIO_SECURE,
)


def init_minio() -> None:
    try:
        bucket_exists = minio_client.bucket_exists(settings.MINIO_BUCKET_NAME)
        if not bucket_exists:
            minio_client.make_bucket(settings.MINIO_BUCKET_NAME)
            print(f"MinIO bucket '{settings.MINIO_BUCKET_NAME}' created successfully.")
        else:
            print(f"MinIO bucket '{settings.MINIO_BUCKET_NAME}' already exists.")
    except Exception as e:
        print(f"Error initializing MinIO: {e}")
        # Note: In production or testing, we might want to log this or raise depending on deployment
