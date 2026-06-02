from fastapi import APIRouter
from fastapi.responses import FileResponse

router = APIRouter()


@router.get("/login")
def login_page():
    return FileResponse("app/static/login.html")


@router.get("/")
def game_page():
    return FileResponse("app/static/index.html")


@router.get("/ranking")
def ranking_page():
    return FileResponse("app/static/ranking.html")
