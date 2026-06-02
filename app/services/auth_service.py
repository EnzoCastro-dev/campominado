from fastapi import HTTPException, status
from app.auth import create_token, hash_password, verify_password
from app.repositories.user_repository import UserRepository


class AuthService:
    def __init__(self, db):
        self.repo = UserRepository(db)

    def register(self, email, password):
        if self.repo.get_by_email(email):
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Email já cadastrado")
        self.repo.create(email, hash_password(password))
        return {"message": "Cadastro realizado"}

    def login(self, email, password):
        user = self.repo.get_by_email(email)
        if not user or not verify_password(password, user.password_hash):
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Email ou senha inválidos")
        return {"access_token": create_token(user.id), "token_type": "bearer"}
