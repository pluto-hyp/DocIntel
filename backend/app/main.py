from fastapi import FastAPI

from app.routers import health, uploads, chat

app = FastAPI()

app.include_router(health.router)
app.include_router(uploads.router)
app.include_router(chat.router)
