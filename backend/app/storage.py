import uuid
from datetime import datetime, timezone
from pathlib import Path

from fastapi import HTTPException, UploadFile

from app.config import ALLOWED_TYPES, MAX_FILE_SIZE
from app.services.supabase_client import supabase

STORAGE_BUCKET = "documents"


async def save_single_file(file: UploadFile, user_id: str) -> dict:
    ext = Path(file.filename).suffix.lower()
    if ext not in ALLOWED_TYPES:
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported file type '{ext}' for '{file.filename}'. "
                   f"Allowed: {list(ALLOWED_TYPES.keys())}",
        )

    contents = bytearray()
    chunk_size = 1024 * 1024
    while chunk := await file.read(chunk_size):
        contents.extend(chunk)
        if len(contents) > MAX_FILE_SIZE:
            raise HTTPException(
                status_code=413,
                detail=f"'{file.filename}' exceeds max size of "
                       f"{MAX_FILE_SIZE // (1024*1024)} MB",
            )

    if not contents:
        raise HTTPException(status_code=400, detail=f"'{file.filename}' is empty")

    file_id = uuid.uuid4().hex
    stored_filename = f"{file_id}{ext}"
    # Prefixing with user_id keeps each user's files in their own "folder"
    # inside the bucket — makes cleanup and access control easier to reason
    # about, since one user's path can never collide with another's.
    storage_path = f"{user_id}/{stored_filename}"

    supabase.storage.from_(STORAGE_BUCKET).upload(
        storage_path,
        bytes(contents),
        file_options={"content-type": file.content_type or "application/octet-stream"},
    )

    return {
        "original_filename": file.filename,
        "stored_filename": stored_filename,
        "storage_path": storage_path,
        "content_type": file.content_type,
        "extension": ext,
        "size_bytes": len(contents),
        "uploaded_at": datetime.now(timezone.utc).isoformat(),
        # Kept only for immediate in-memory parsing in this same request —
        # never written to the database, never persisted anywhere.
        "content_bytes": bytes(contents),
    }
