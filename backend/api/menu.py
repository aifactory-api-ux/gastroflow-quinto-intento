from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from db.session import get_db
from db.crud import get_menu

router = APIRouter()


@router.get("/menu")
def get_menu_endpoint(db: Session = Depends(get_db)):
    return get_menu(db)