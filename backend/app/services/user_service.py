from app.models import User
from app.database import SessionLocal
from sqlalchemy import select

# Insert Data
def create_user(name: str, email: str, password: str):
    with SessionLocal() as session:
        user = User(name=name, email=email, password_hash=password)
        session.add(user)
        session.commit()
        session.refresh(user)
        return user

#Retrieve Data    
def get_user_by_email(email:str):
    with SessionLocal() as session:
        stmt = select(User).where(User.email == email)
        return session.execute(stmt).scalar_one_or_none()
    
#Retrieve Data from id 
def get_user_by_id(user_id: int):
    with SessionLocal() as session:
        stmt = select(User).where(User.id == user_id)
        return session.execute(stmt).scalar_one_or_none()
