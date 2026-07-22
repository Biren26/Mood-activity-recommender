from datetime import datetime, timedelta, UTC

from fastapi import Response
from jose import JWTError, jwt
from passlib.context import CryptContext

from .config import get_settings


# Load application settings
settings = get_settings()


# Security configuration
SECRET_KEY = settings.SECRET_KEY
ALGORITHM = settings.ALGORITHM

ACCESS_TOKEN_EXPIRE_MINUTES = (
    settings.ACCESS_TOKEN_EXPIRE_MINUTES
)

REFRESH_TOKEN_EXPIRE_MINUTES = (
    settings.REFRESH_TOKEN_EXPIRE_MINUTES
)


# Password hashing configuration
pwd_context = CryptContext(
    schemes=["argon2"],
    deprecated="auto",
)


# Hash password
def hash_password(password: str) -> str:
    """Hashes a plain-text password."""
    return pwd_context.hash(password)


# Verify password
def verify_password(
    plain_password: str,
    hashed_password: str,
) -> bool:
    """Verifies a plain-text password against a stored hash."""
    return pwd_context.verify(
        plain_password,
        hashed_password,
    )


# Create access token
def create_access_token(data: dict) -> str:
    """Creates a short-lived JWT access token."""

    to_encode = data.copy()

    expire = datetime.now(UTC) + timedelta(
        minutes=ACCESS_TOKEN_EXPIRE_MINUTES
    )

    to_encode.update({
        "exp": expire,
        "type": "access",
    })

    return jwt.encode(
        to_encode,
        SECRET_KEY,
        algorithm=ALGORITHM,
    )


# Create refresh token
def create_refresh_token(data: dict) -> str:
    """Creates a long-lived JWT refresh token."""

    to_encode = data.copy()

    expire = datetime.now(UTC) + timedelta(
        minutes=REFRESH_TOKEN_EXPIRE_MINUTES
    )

    to_encode.update({
        "exp": expire,
        "type": "refresh",
    })

    return jwt.encode(
        to_encode,
        SECRET_KEY,
        algorithm=ALGORITHM,
    )


# Decode token
def decode_token(token: str) -> dict | None:
    """
    Decodes and verifies a JWT token.

    Returns:
        dict: Token payload if valid.
        None: If the token is invalid or expired.
    """

    try:
        return jwt.decode(
            token,
            SECRET_KEY,
            algorithms=[ALGORITHM],
        )

    except JWTError:
        return None


# Create both access and refresh tokens
def issue_tokens(data: dict) -> dict[str, str]:
    """
    Creates both access and refresh tokens.
    """

    access_token = create_access_token(data)
    refresh_token = create_refresh_token(data)

    return {
        "access_token": access_token,
        "refresh_token": refresh_token,
    }


# Store tokens in HTTP-only cookies
def set_auth_cookies(
    response: Response,
    access_token: str,
    refresh_token: str,
):
    """
    Stores authentication tokens in secure HTTP-only cookies.
    """

    response.set_cookie(
        key="access_token",
        value=access_token,
        httponly=True,
        secure=not settings.DEBUG,
        samesite="lax",
        max_age=ACCESS_TOKEN_EXPIRE_MINUTES * 60,
        path="/",
    )

    response.set_cookie(
        key="refresh_token",
        value=refresh_token,
        httponly=True,
        secure=not settings.DEBUG,
        samesite="lax",
        max_age=REFRESH_TOKEN_EXPIRE_MINUTES * 60,
        path="/api/v1/auth/refresh",
    )