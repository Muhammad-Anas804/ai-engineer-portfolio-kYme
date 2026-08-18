from pydantic import BaseModel, EmailStr, Field


class ContactMessageCreate(BaseModel):
    name: str = Field(min_length=2, max_length=255)
    email: EmailStr
    company: str | None = Field(default=None, max_length=255)
    project_type: str | None = Field(default=None, max_length=255)
    budget: str | None = Field(default=None, max_length=100)
    message: str = Field(min_length=10, max_length=5000)


class ContactMessageResponse(BaseModel):
    success: bool
    detail: str
