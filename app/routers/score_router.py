from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.auth import get_current_user
from app.database import get_db
from app.schemas.score_schema import ScoreCreate, ScoreResponse
from app.services.score_service import ScoreService

router = APIRouter(prefix="/scores", tags=["scores"])


@router.post("")
def create_score(
    data: ScoreCreate,
    db: Session = Depends(get_db),
    user=Depends(get_current_user)
):
    return ScoreService(db).create(user.id, data.seconds, data.board_size)


@router.get("/ranking", response_model=list[ScoreResponse])
def ranking(
    db: Session = Depends(get_db),
    user=Depends(get_current_user)
):
    return ScoreService(db).ranking()