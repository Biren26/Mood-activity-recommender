from passlib.context import CryptContext
from jose import jwt 
from datetime import datetime, timedelta

# Tell passlib to use bcrypt for hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

#signature 
SECRET_KEY = "supersecretkey"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30


#hasing 
def hash_password(password: str) -> str:
    """Hashes a plain-text password."""
    return pwd_context.hash(password)

#verification
def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Verifies a plain-text password against the stored hash (useful for login later)."""
    return pwd_context.verify(plain_password, hashed_password)

#create token
def create_access_token(data:dict):
    to_encode = data.copy()

    expire = datetime.utcnow() + timedelta(
        minutes=ACCESS_TOKEN_EXPIRE_MINUTES
    )

    to_encode.update({"exp": expire})

    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)