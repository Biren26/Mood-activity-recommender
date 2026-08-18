# app/api/routes/auth.py
from fastapi import APIRouter, HTTPException, Response, Depends
from sqlalchemy.ext.asyncio import AsyncSession
import httpx
import uuid
from pydantic import BaseModel

from app.schemas.user import UserCreate, UserOut, UserLogin
from app.services.user_service import create_user, get_user_by_email
from app.core.security import hash_password, verify_password, create_access_token, set_auth_cookies, ACCESS_TOKEN_EXPIRE_MINUTES
from app.database import get_db
from app.core.config import get_settings

settings = get_settings()

router = APIRouter(prefix="/auth", tags=["auth"])

@router.post("/register", response_model=UserOut)
async def register_user(
    user: UserCreate,
    db: AsyncSession = Depends(get_db)
):
    existing = await get_user_by_email(db, user.email)
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")

    hashed_password = hash_password(user.password)
    db_user = await create_user(db, user.name, user.email, hashed_password)
    return db_user

@router.post("/login")
async def login(
    user: UserLogin,
    response: Response,
    db: AsyncSession = Depends(get_db)
):
    db_user = await get_user_by_email(db, user.email)

    if not db_user:
        raise HTTPException(401, "Invalid credentials")
    
    if not verify_password(user.password, db_user.password_hash):
        raise HTTPException(401, "Invalid credentials")
    
    token = create_access_token({"sub": str(db_user.id)})

    response.set_cookie(
        key="access_token",
        value=token,
        httponly=True,
        secure=not settings.DEBUG,
        samesite="lax",
        max_age=ACCESS_TOKEN_EXPIRE_MINUTES * 60,
        path="/",
    )

    return {
        "message": "Login successful",
        "user": {
            "id": str(db_user.id),
            "name": db_user.name,
            "email": db_user.email
        }
    }

@router.post("/logout")
async def logout(response: Response):
    response.delete_cookie("access_token", path="/")
    return {"message": "Logged out"}

class GoogleLoginRequest(BaseModel):
    credential: str

@router.post("/google")
async def google_login(
    payload: GoogleLoginRequest,
    response: Response,
    db: AsyncSession = Depends(get_db)
):
    token = payload.credential
    
    # Verify the token via Google's tokeninfo API
    async with httpx.AsyncClient() as client:
        try:
            res = await client.get(
                f"https://oauth2.googleapis.com/tokeninfo?id_token={token}",
                timeout=10.0
            )
        except Exception as e:
            raise HTTPException(
                status_code=400,
                detail=f"Failed to reach Google token verification: {str(e)}"
            )
            
    if res.status_code != 200:
        raise HTTPException(
            status_code=400,
            detail="Invalid Google credential"
        )
        
    google_data = res.json()
    
    # Validate audience (if configured)
    client_id = settings.GOOGLE_CLIENT_ID
    if client_id:
        aud = google_data.get("aud")
        if aud != client_id:
            raise HTTPException(
                status_code=400,
                detail="Audience mismatch"
            )
            
    email = google_data.get("email")
    name = google_data.get("name", email.split("@")[0] if email else "Google User")
    
    if not email:
        raise HTTPException(
            status_code=400,
            detail="Google account does not provide an email"
        )
        
    # Check if user exists
    db_user = await get_user_by_email(db, email)
    
    if not db_user:
        # Create user with a dummy/random password (which is hashed)
        random_pass = str(uuid.uuid4())
        hashed = hash_password(random_pass)
        db_user = await create_user(db, name, email, hashed)
        
    # Issue token
    access_token = create_access_token({"sub": str(db_user.id)})
    
    # Store token in HTTP-only cookies
    response.set_cookie(
        key="access_token",
        value=access_token,
        httponly=True,
        secure=not settings.DEBUG,
        samesite="lax",
        max_age=ACCESS_TOKEN_EXPIRE_MINUTES * 60,
        path="/",
    )
    
    return {
        "message": "Login successful",
        "user": {
            "id": str(db_user.id),
            "name": db_user.name,
            "email": db_user.email
        }
    }