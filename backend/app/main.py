from fastapi import FastAPI
from pydantic import BaseModel
from models import create_table
from app.services.user_service import create_user
from app.schemas.user import UserCreate

app = FastAPI()
create_table()

@app.post("/register")
def register_user(user: UserCreate):

    db_user = create_user(
        user.name,
        user.email,
        user.password
    )

    return {
        "id": db_user.id,
        "name": db_user.name,
        "email": db_user.email
    } 