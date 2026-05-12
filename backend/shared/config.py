import os
from functools import lru_cache
from typing import Optional


class Settings:
    def __init__(self):
        self.postgres_host: str = os.getenv("POSTGRES_HOST", "localhost")
        self.postgres_port: int = int(os.getenv("POSTGRES_PORT", "5432"))
        self.postgres_user: str = os.getenv("POSTGRES_USER", "gastroflow")
        self.postgres_password: str = os.getenv("POSTGRES_PASSWORD", "supersecret")
        self.postgres_db: str = os.getenv("POSTGRES_DB", "gastroflow")

        self.minio_endpoint: str = os.getenv("MINIO_ENDPOINT", "localhost:9000")
        self.minio_access_key: str = os.getenv("MINIO_ACCESS_KEY", "minioadmin")
        self.minio_secret_key: str = os.getenv("MINIO_SECRET_KEY", "minioadmin")
        self.minio_bucket: str = os.getenv("MINIO_BUCKET", "gastroflow-images")

        self.redis_host: str = os.getenv("REDIS_HOST", "localhost")
        self.redis_port: int = int(os.getenv("REDIS_PORT", "6379"))

        self.backend_port: int = int(os.getenv("BACKEND_PORT", "23001"))
        self.admin_username: str = os.getenv("ADMIN_USERNAME", "admin")
        self.admin_password: str = os.getenv("ADMIN_PASSWORD", "admin123")
        self.secret_key: str = os.getenv("SECRET_KEY", "change_this_secret")
        self.allowed_origins: str = os.getenv("ALLOWED_ORIGINS", "http://localhost:23002")
        self.base_url: str = os.getenv("BASE_URL", "http://localhost:23002")

    @property
    def database_url(self) -> str:
        return f"postgresql://{self.postgres_user}:{self.postgres_password}@{self.postgres_host}:{self.postgres_port}/{self.postgres_db}"


@lru_cache()
def get_settings() -> Settings:
    return Settings()