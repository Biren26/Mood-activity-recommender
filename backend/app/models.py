from sqlalchemy.orm import  Mapped, mapped_column
from sqlalchemy import String
from app.database import Base, engine

# class Base(DeclarativeBase):
#     pass

class User(Base):
    __tablename__="users"

    id:Mapped[int] = mapped_column(primary_key=True)
    name:Mapped[str] = mapped_column(String(50), nullable=False)
    email:Mapped[str] = mapped_column(String, nullable= False, unique=True)
    password:Mapped[str] = mapped_column(String, nullable= False)

def create_table():
    Base.metadata.create_all(engine)