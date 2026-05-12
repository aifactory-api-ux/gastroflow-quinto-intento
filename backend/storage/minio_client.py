import uuid
import os
from minio import Minio
from minio.error import S3Error
from shared.config import get_settings

_minio_client = None


def get_minio_client():
    global _minio_client
    if _minio_client is None:
        settings = get_settings()
        _minio_client = Minio(
            settings.minio_endpoint,
            access_key=settings.minio_access_key,
            secret_key=settings.minio_secret_key,
            secure=False
        )
    return _minio_client


def upload_image(file_content: bytes, filename: str, content_type: str) -> str:
    settings = get_settings()
    bucket_name = settings.minio_bucket
    client = get_minio_client()

    if not client.bucket_exists(bucket_name):
        client.make_bucket(bucket_name)

    ext = os.path.splitext(filename)[1] if filename else ".jpg"
    object_name = f"{uuid.uuid4()}{ext}"

    client.put_object(
        bucket_name,
        object_name,
        file_content,
        len(file_content),
        content_type=content_type
    )

    return f"http://{settings.minio_endpoint}/{bucket_name}/{object_name}"


def delete_image(image_url: str) -> bool:
    try:
        settings = get_settings()
        bucket_name = settings.minio_bucket
        client = get_minio_client()
        object_name = image_url.split(f"/{bucket_name}/")[-1]
        client.remove_object(bucket_name, object_name)
        return True
    except S3Error:
        return False


def get_image_url(object_name: str) -> str:
    settings = get_settings()
    return f"http://{settings.minio_endpoint}/{settings.minio_bucket}/{object_name}"