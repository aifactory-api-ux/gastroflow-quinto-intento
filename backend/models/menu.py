from pydantic import BaseModel, ConfigDict
from typing import List, Optional


class MenuCategory(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    description: Optional[str] = None
    order: int


class MenuProduct(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    category_id: int
    name: str
    description: Optional[str] = None
    price: float
    image_url: Optional[str] = None
    available: bool
    order: int


class MenuResponse(BaseModel):
    categories: List[MenuCategory]
    products: List[MenuProduct]


class MenuCategoryCreate(BaseModel):
    name: str
    description: Optional[str] = None
    order: int


class MenuProductCreate(BaseModel):
    category_id: int
    name: str
    description: Optional[str] = None
    price: float
    available: bool
    order: int


class MenuCategoryUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    order: Optional[int] = None


class MenuProductUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    price: Optional[float] = None
    available: Optional[bool] = None
    order: Optional[int] = None