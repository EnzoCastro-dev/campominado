from datetime import datetime
from pydantic import BaseModel, Field


class ScoreCreate(BaseModel):
    seconds: int = Field(gt=0)
    board_size: str


class ScoreResponse(BaseModel):
    id: int
    email: str
    seconds: int
    board_size: str
    created_at: datetime
