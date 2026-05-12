from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from db.session import get_db
from db.crud import create_product, update_product, delete_product
from models.menu import MenuProductCreate, MenuProductUpdate, MenuProduct

router = APIRouter()


@router.post("/products", response_model=MenuProduct)
def create_product_endpoint(
    product_data: MenuProductCreate,
    db: Session = Depends(get_db)
):
    return create_product(db, product_data)


@router.patch("/products/{product_id}", response_model=MenuProduct)
def update_product_endpoint(
    product_id: int,
    product_data: MenuProductUpdate,
    db: Session = Depends(get_db)
):
    result = update_product(db, product_id, product_data)
    if not result:
        raise HTTPException(status_code=404, detail="Product not found")
    return result


@router.delete("/products/{product_id}")
def delete_product_endpoint(
    product_id: int,
    db: Session = Depends(get_db)
):
    success = delete_product(db, product_id)
    if not success:
        raise HTTPException(status_code=404, detail="Product not found")
    return {"success": True}