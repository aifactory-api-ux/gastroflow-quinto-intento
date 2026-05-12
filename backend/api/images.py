from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from sqlalchemy.orm import Session
from db.session import get_db
from db.models import Product
from storage.minio_client import upload_image, delete_image

router = APIRouter()


@router.post("/products/{product_id}/image")
async def upload_product_image(
    product_id: int,
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")

    if product.image_url:
        delete_image(product.image_url)

    content = await file.read()
    image_url = upload_image(content, file.filename, file.content_type or "image/jpeg")

    product.image_url = image_url
    db.commit()

    return {"image_url": image_url}


@router.delete("/products/{product_id}/image")
def delete_product_image(
    product_id: int,
    db: Session = Depends(get_db)
):
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")

    if product.image_url:
        delete_image(product.image_url)
        product.image_url = None
        db.commit()

    return {"success": True}