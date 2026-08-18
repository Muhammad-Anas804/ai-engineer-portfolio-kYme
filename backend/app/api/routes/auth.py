from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.logging import logger
from app.core.security import create_access_token, create_refresh_token, decode_token, verify_password
from app.database.session import get_db
from app.models.admin_user import AdminUser
from app.schemas.auth import LoginRequest, RefreshRequest, TokenResponse

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/login", response_model=TokenResponse)
def login(payload: LoginRequest, db: Session = Depends(get_db)) -> TokenResponse:
    admin = db.query(AdminUser).filter(AdminUser.email == payload.email).first()

    invalid_credentials = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid email or password"
    )

    if admin is None or not verify_password(payload.password, admin.hashed_password):
        logger.warning("Failed admin login attempt for email=%s", payload.email)
        raise invalid_credentials

    if not admin.is_active:
        raise invalid_credentials

    logger.info("Admin login success: %s", admin.email)
    return TokenResponse(
        access_token=create_access_token(admin.email),
        refresh_token=create_refresh_token(admin.email),
    )


@router.post("/refresh", response_model=TokenResponse)
def refresh(payload: RefreshRequest, db: Session = Depends(get_db)) -> TokenResponse:
    token_data = decode_token(payload.refresh_token)

    invalid_token = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid or expired refresh token"
    )

    if token_data is None or token_data.get("type") != "refresh":
        raise invalid_token

    email = token_data.get("sub")
    admin = db.query(AdminUser).filter(AdminUser.email == email, AdminUser.is_active.is_(True)).first()
    if admin is None:
        raise invalid_token

    return TokenResponse(
        access_token=create_access_token(admin.email),
        refresh_token=create_refresh_token(admin.email),
    )


@router.post("/logout")
def logout() -> dict[str, str]:
    return {"detail": "Logged out"}
