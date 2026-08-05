from contextlib import asynccontextmanager
from fastapi import FastAPI
from app.middleware import setup_middleware
from app.database import engine, Base
from app.api.routes import auth, users, recommend

@asynccontextmanager
async def lifespan(app: FastAPI):
    yield
    # Shutdown: Clean up
    await engine.dispose()

app = FastAPI(
    title="Felto",
    lifespan=lifespan
)

# CORS for Next.js frontend
setup_middleware(app)

# include routes
app.include_router(auth.router)
app.include_router(users.router)
app.include_router(recommend.router)

@app.get("/")
def root():
    return {"message": "API is running"}

# reload trigger