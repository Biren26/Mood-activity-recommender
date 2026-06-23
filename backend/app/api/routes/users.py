from app.core.dependencies import get_current_user
from fastapi import APIRouter,  Depends

router = APIRouter(prefix="/users", tags=["users"])

@router.get("/")
def profile(user_id: str = Depends(get_current_user)):
    return {"user_id": user_id}