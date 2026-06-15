from fastapi import FastAPI
from app.middleware import setup_middleware
from app.models import create_table
from app.api.routes import auth

app = FastAPI(title="My App")

# create tables on startup
create_table()

# CORS for Next.js frontend
setup_middleware(app)

# include routes
app.include_router(auth.router)

@app.get("/")
def root():
    return {"message": "API is running"}