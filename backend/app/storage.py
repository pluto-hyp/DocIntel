import uuid
from datetime import datetime, timezone
from pathlib import Path
from fastapi import HTTPException, UploadFile

from app.config import UPLOAD_DIR, ALLOWED_TYPES, MAX_FILE_SIZE


async def save_single_file(file: UploadFile) -> dict:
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
    safe_filename = f"{file_id}{ext}"
    dest_path = UPLOAD_DIR / safe_filename

    with open(dest_path, "wb") as f:
        f.write(contents)

    return {
        "original_filename": file.filename,
        "stored_filename": safe_filename,
        "content_type": file.content_type,
        "extension": ext,
        "size_bytes": len(contents),
        "uploaded_at": datetime.now(timezone.utc).isoformat(),
        "path": str(dest_path),
    }
