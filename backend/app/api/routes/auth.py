from fastapi import APIRouter, HTTPException, Response, Depends
from app.schemas.user import UserCreate, UserOut, UserLogin
from app.services.user_service import create_user, get_user_by_email
from app.core.security import ( hash_password, verify_password, create_access_token )

router = APIRouter(prefix="/auth", tags=["auth"])

@router.post("/register", response_model=UserOut)
def register_user(user: UserCreate):
    # print("Received user:", user)
    # print("Password length:", len(user.password))
    # print("Password:", user.password)
    # check if email already exists
    existing = get_user_by_email(user.email)
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")

    hashed_password = hash_password(
        user.password
    )

    db_user = create_user(user.name, user.email, hashed_password)
    return db_user

@router.post("/login")
def login(user:UserLogin, response:Response):

    db_user = get_user_by_email(user.email)

    if not db_user:
        raise HTTPException(401, "Invalid credentials")
    
    if not verify_password(user.password, db_user.password):
        raise HTTPException(401, "Invalid credentials")
    
    token = create_access_token(
        {"sub": str(db_user.id)}
    )

    response.set_cookie(
        key = "access_token",
        value = token,
        httponly= True,
        secure=False,
        samesite="lax"
    )

    return {"message": "Login successful"}

@router.post("/logout")
def logout(response: Response):
    response.delete_cookie("access_token")

    return {"message": "Logged out"}