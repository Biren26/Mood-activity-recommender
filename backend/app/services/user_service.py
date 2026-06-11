from models import User
from database import SessionLocal
from sqlalchemy import select

#Insert Data 
def create_user(name: str, email:str, passowrd:str):
    with SessionLocal() as session:
        user = User(name=name, email=email, password=password)
        session.add(user)
        session.commit()