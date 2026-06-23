from fastapi import Request, HTTPException
from jose import jwt, JWTError
from app.core.security import SECRET_KEY, ALGORITHM

def get_current_user(request: Request):
     token = request.cookies.get("access_token")

     if not token:
          raise HTTPException(401, "Not authenticated")
     
     try:
          payload = jwt.decode(
               token,
               SECRET_KEY,
               algorithms = [ALGORITHM]
          )

          user_id = payload.get('sub')
          return user_id
     
     except JWTError:
          raise HTTPException(401, "Invalid token")