from datetime import datetime
from enum import Enum
from pydantic import BaseModel

class Status(str, Enum):
    DRAFT = "rascunho"
    SCHEDULED = "agendado"
    PUBLISHED = "publicado"
    FAILED = "falhou"

class PostCreate(BaseModel):
    image_prompt: str
    text_prompt: str

class PostResponse(BaseModel):
    id: int
    image_prompt: str
    text_prompt: str
    image: str
    text: str
    scheduled_at: datetime | None = None
    status: Status
    created_at: datetime
    author_id: int

    model_config = {"from_attributes": True}

class PostUpdate(BaseModel):
    text: str
    scheduled_at: datetime
    status: Status