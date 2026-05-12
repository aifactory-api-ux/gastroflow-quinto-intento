from sqlalchemy.orm import Session
from db.models import Category, Product
from models.menu import (
    MenuCategory, MenuProduct, MenuResponse,
    MenuCategoryCreate, MenuProductCreate,
    MenuCategoryUpdate, MenuProductUpdate
)
from typing import List, Optional


def get_menu(db: Session) -> MenuResponse:
    categories = db.query(Category).order_by(Category.order).all()
    products = db.query(Product).order_by(Product.order).all()

    return MenuResponse(
        categories=[MenuCategory.model_validate(c) for c in categories],
        products=[MenuProduct.model_validate(p) for p in products]
    )


def create_category(db: Session, category_data: MenuCategoryCreate) -> MenuCategory:
    category = Category(
        name=category_data.name,
        description=category_data.description,
        order=category_data.order
    )
    db.add(category)
    db.commit()
    db.refresh(category)
    return MenuCategory.model_validate(category)


def update_category(db: Session, category_id: int, category_data: MenuCategoryUpdate) -> Optional[MenuCategory]:
    category = db.query(Category).filter(Category.id == category_id).first()
    if not category:
        return None

    if category_data.name is not None:
        category.name = category_data.name
    if category_data.description is not None:
        category.description = category_data.description
    if category_data.order is not None:
        category.order = category_data.order

    db.commit()
    db.refresh(category)
    return MenuCategory.model_validate(category)


def delete_category(db: Session, category_id: int) -> bool:
    category = db.query(Category).filter(Category.id == category_id).first()
    if not category:
        return False
    db.delete(category)
    db.commit()
    return True


def create_product(db: Session, product_data: MenuProductCreate) -> MenuProduct:
    product = Product(
        category_id=product_data.category_id,
        name=product_data.name,
        description=product_data.description,
        price=product_data.price,
        available=product_data.available,
        order=product_data.order
    )
    db.add(product)
    db.commit()
    db.refresh(product)
    return MenuProduct.model_validate(product)


def update_product(db: Session, product_id: int, product_data: MenuProductUpdate) -> Optional[MenuProduct]:
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        return None

    if product_data.name is not None:
        product.name = product_data.name
    if product_data.description is not None:
        product.description = product_data.description
    if product_data.price is not None:
        product.price = product_data.price
    if product_data.available is not None:
        product.available = product_data.available
    if product_data.order is not None:
        product.order = product_data.order

    db.commit()
    db.refresh(product)
    return MenuProduct.model_validate(product)


def delete_product(db: Session, product_id: int) -> bool:
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        return False
    db.delete(product)
    db.commit()
    return True


def seed_data_if_empty(db: Session):
    if db.query(Category).count() == 0:
        categories = [
            Category(name="Entradas", description="Deliciosas entradas para comenzar", order=1),
            Category(name="Platos Principales", description="Nuestros platos fuertes más populares", order=2),
            Category(name="Bebidas", description="Refrescantes bebidas", order=3),
            Category(name="Postres", description="Dulces tentaciones para el final", order=4),
        ]
        db.add_all(categories)
        db.commit()

        products = [
            Product(category_id=1, name="Bruschetta de Tomate", description="Tomates frescos con albahaca y ajo", price=8.50, available=True, order=1),
            Product(category_id=1, name="Carpaccio de Res", description="Finas láminas de res con aceite de oliva", price=12.00, available=True, order=2),
            Product(category_id=1, name="Sopa del Día", description="Sopa cremosa según disponibilidad", price=6.50, available=True, order=3),
            Product(category_id=2, name="Filete de Salmón", description="Salmón a la parrilla con verduras", price=24.00, available=True, order=1),
            Product(category_id=2, name="Risotto de Hongos", description="Cremoso risotto con hongos porcini", price=18.00, available=True, order=2),
            Product(category_id=2, name="Pollo al Limón", description="Pechuga de pollo con salsa de limón", price=16.50, available=True, order=3),
            Product(category_id=3, name="Limonada Natural", description="Limonada fresca hecha en casa", price=4.00, available=True, order=1),
            Product(category_id=3, name="Jugo de Naranja", description="Jugo recién exprimido", price=5.00, available=True, order=2),
            Product(category_id=4, name="Tiramisú", description="Clásico postre italiano", price=9.00, available=True, order=1),
            Product(category_id=4, name="Helado Artesanal", description="Helado de vainilla con salsa de chocolate", price=7.50, available=True, order=2),
        ]
        db.add_all(products)
        db.commit()