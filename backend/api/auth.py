from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from db.session import get_db
from models.auth import AuthRequest, AuthResponse
from shared.utils import verify_password, create_access_token
from shared.config import get_settings

router = APIRouter()


@router.post("/auth/login", response_model=AuthResponse)
def login_endpoint(
    auth_data: AuthRequest,
    db: Session = Depends(get_db)
):
    settings = get_settings()

    if auth_data.username != settings.admin_username:
        raise HTTPException(status_code=401, detail="Invalid credentials")

    if not verify_password(auth_data.password, settings.admin_password):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    access_token = create_access_token(auth_data.username, settings.secret_key)

    return AuthResponse(access_token=access_token, token_type="bearer")