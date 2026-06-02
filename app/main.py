from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from app.database import Base, engine
from app.models import User, Score
from app.routers import auth_router, page_router, score_router

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Campo Minado")
app.mount("/static", StaticFiles(directory="app/static"), name="static")
app.include_router(page_router.router)
app.include_router(auth_router.router)
app.include_router(score_router.router)
