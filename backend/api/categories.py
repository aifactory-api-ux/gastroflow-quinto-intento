from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from db.session import get_db
from db.crud import create_category, update_category, delete_category
from models.menu import MenuCategoryCreate, MenuCategoryUpdate, MenuCategory
from db.models import Category
from typing import Optional

router = APIRouter()


@router.post("/categories", response_model=MenuCategory)
def create_category_endpoint(
    category_data: MenuCategoryCreate,
    db: Session = Depends(get_db)
):
    return create_category(db, category_data)


@router.patch("/categories/{category_id}", response_model=MenuCategory)
def update_category_endpoint(
    category_id: int,
    category_data: MenuCategoryUpdate,
    db: Session = Depends(get_db)
):
    result = update_category(db, category_id, category_data)
    if not result:
        raise HTTPException(status_code=404, detail="Category not found")
    return result


@router.delete("/categories/{category_id}")
def delete_category_endpoint(
    category_id: int,
    db: Session = Depends(get_db)
):
    success = delete_category(db, category_id)
    if not success:
        raise HTTPException(status_code=404, detail="Category not found")
    return {"success": True}