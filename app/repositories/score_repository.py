from app.models.score import Score
from app.models.user import User


class ScoreRepository:
    def __init__(self, db):
        self.db = db

    def create(self, user_id, seconds, board_size):
        score = Score(user_id=user_id, seconds=seconds, board_size=board_size)
        self.db.add(score)
        self.db.commit()
        self.db.refresh(score)
        return score

    def ranking(self):
        return self.db.query(Score, User.email).join(User, User.id == Score.user_id).order_by(Score.seconds.asc(), Score.created_at.asc()).limit(30).all()
