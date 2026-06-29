from fastapi import APIRouter,  Depends
from app.core.dependencies import get_current_user
from app.schemas.user import UserOut
from app.services.user_service import get_user_by_id

router = APIRouter(prefix="/users", tags=["users"])

@router.get("/me", response_model=UserOut)
def get_me(user_id: str = Depends(get_current_user)):
    return get_user_by_id(int(user_id))