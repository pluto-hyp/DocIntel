from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import health, uploads, chat, account

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router)
app.include_router(uploads.router)
app.include_router(chat.router)
app.include_router(account.router)
