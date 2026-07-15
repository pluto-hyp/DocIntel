import json
import uuid
from datetime import datetime, timezone
from pathlib import Path

from fastapi import HTTPException, UploadFile

from app.config import UPLOAD_DIR, METADATA_FILE, ALLOWED_TYPES, MAX_FILE_SIZE


def _load_metadata() -> dict:
    if METADATA_FILE.exists():
        with open(METADATA_FILE, "r") as f:
            return json.load(f)
    return {}


def _save_metadata(data: dict) -> None:
    with open(METADATA_FILE, "w") as f:
        json.dump(data, f, indent=2)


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

    record = {
        "file_id": file_id,
        "original_filename": file.filename,
        "stored_filename": safe_filename,
        "content_type": file.content_type,
        "extension": ext,
        "size_bytes": len(contents),
        "uploaded_at": datetime.now(timezone.utc).isoformat(),
        "path": str(dest_path),
    }

    store = _load_metadata()
    store[file_id] = record
    _save_metadata(store)

    return record


def get_metadata_store() -> dict:
    return _load_metadata()


def delete_file_record(file_id: str) -> None:
    store = _load_metadata()
    record = store.get(file_id)
    if record is None:
        raise HTTPException(status_code=404, detail="File not found")

    path = Path(record["path"])
    if path.exists():
        path.unlink()

    del store[file_id]
    _save_metadata(store)