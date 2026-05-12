from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session
from shared.config import get_settings
import time

settings = get_settings()

engine = create_engine(settings.database_url, pool_pre_ping=True)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def wait_for_db(max_retries: int = 30, retry_interval: int = 2):
    for i in range(max_retries):
        try:
            engine.connect()
            return True
        except Exception as e:
            if i == max_retries - 1:
                raise e
            time.sleep(retry_interval)
    return False