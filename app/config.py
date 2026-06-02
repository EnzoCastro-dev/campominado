from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    database_url: str = "postgresql://campo_user:123456@localhost:5432/campo_minado"
    secret_key: str = "campo_minado_dev_key_2026"
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 120

    class Config:
        env_file = ".env"


settings = Settings()
