from fastapi import HTTPException, status
from app.repositories.score_repository import ScoreRepository


class ScoreService:
    def __init__(self, db):
        self.repo = ScoreRepository(db)

    def create(self, user_id, seconds, board_size):
        if board_size not in ["9x9", "16x16", "30x16"]:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Tamanho inválido")
        self.repo.create(user_id, seconds, board_size)
        return {"message": "Score salvo"}

    def ranking(self):
        rows = self.repo.ranking()
        result = []
        for score, email in rows:
            result.append({
                "id": score.id,
                "email": email,
                "seconds": score.seconds,
                "board_size": score.board_size,
                "created_at": score.created_at
            })
        return result
