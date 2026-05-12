from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from api.menu import router as menu_router
from api.categories import router as categories_router
from api.products import router as products_router
from api.auth import router as auth_router
from api.images import router as images_router
from db.session import Base, engine, wait_for_db
from db.crud import seed_data_if_empty
from shared.config import get_settings

settings = get_settings()


@asynccontextmanager
async def lifespan(app: FastAPI):
    wait_for_db()
    from db.session import SessionLocal
    db = SessionLocal()
    try:
        Base.metadata.create_all(bind=engine)
        seed_data_if_empty(db)
    finally:
        db.close()
    yield


app = FastAPI(title="GastroFlow API", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins.split(","),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(menu_router, prefix="/api", tags=["menu"])
app.include_router(categories_router, prefix="/api", tags=["categories"])
app.include_router(products_router, prefix="/api", tags=["products"])
app.include_router(auth_router, prefix="/api", tags=["auth"])
app.include_router(images_router, prefix="/api", tags=["images"])


@app.get("/health")
def health_check():
    return {"status": "healthy"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=settings.backend_port)