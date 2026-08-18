import uuid
from datetime import datetime

from pydantic import BaseModel, ConfigDict


class ProjectBase(BaseModel):
    title: str
    short_description: str
    problem: str | None = None
    solution: str | None = None
    architecture: str | None = None
    implementation_notes: str | None = None
    challenges: str | None = None
    results: str | None = None
    technologies: list[str] = []
    key_features: list[str] = []
    github_url: str | None = None
    live_demo_url: str | None = None
    cover_image_url: str | None = None
    is_featured: bool = False
    display_order: int = 0
    meta_title: str | None = None
    meta_description: str | None = None


class ProjectCreate(ProjectBase):
    slug: str


class ProjectUpdate(BaseModel):
    slug: str | None = None
    title: str | None = None
    short_description: str | None = None
    problem: str | None = None
    solution: str | None = None
    architecture: str | None = None
    implementation_notes: str | None = None
    challenges: str | None = None
    results: str | None = None
    technologies: list[str] | None = None
    key_features: list[str] | None = None
    github_url: str | None = None
    live_demo_url: str | None = None
    cover_image_url: str | None = None
    is_featured: bool | None = None
    is_published: bool | None = None
    display_order: int | None = None
    meta_title: str | None = None
    meta_description: str | None = None


class ProjectRead(ProjectBase):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    slug: str
    is_published: bool
    created_at: datetime
    updated_at: datetime
