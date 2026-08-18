from fastapi import APIRouter, Depends, Request
from slowapi import Limiter
from slowapi.util import get_remote_address
from sqlalchemy.orm import Session

from app.core.config import settings
from app.core.logging import logger
from app.database.session import get_db
from app.models.contact_message import ContactMessage
from app.schemas.contact import ContactMessageCreate, ContactMessageResponse

router = APIRouter(prefix="/contact", tags=["contact"])
limiter = Limiter(key_func=get_remote_address)


@router.post("", response_model=ContactMessageResponse)
@limiter.limit(f"{settings.RATE_LIMIT_PER_MINUTE}/minute")
def submit_contact_message(
    request: Request, payload: ContactMessageCreate, db: Session = Depends(get_db)
) -> ContactMessageResponse:
    message = ContactMessage(
        name=payload.name.strip(),
        email=payload.email,
        company=(payload.company or "").strip() or None,
        project_type=payload.project_type,
        budget=payload.budget,
        message=payload.message.strip(),
    )
    db.add(message)
    db.commit()

    logger.info("New contact message received from %s", payload.email)

    return ContactMessageResponse(success=True, detail="Message received. I will get back to you soon.")
