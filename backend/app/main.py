
import os
import uuid
from pathlib import Path
from datetime import datetime, timezone

from fastapi import FastAPI, UploadFile, File, HTTPException, status

app = FastAPI()

UPLOAD_DIR = Path("uploads")
UPLOAD_DIR.mkdir(exist_ok=True)

ALLOWED_TYPES = {
    ".pdf": "application/pdf",
    ".txt": "text/plain",
    ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
}

MAX_FILE_SIZE = 20 * 1024 * 1024  # equals to 20 MB

def _load_metadata() -> dict:
    if METADATA_FILE.exists():
        with open(METADATA_FILE, "r") as f:
            return json.load(f)
    return {}


def _save_metadata(data: dict) -> None:
    with open(METADATA_FILE, "w") as f:
        json.dump(data, f, indent=2)


async def _save_single_file(file: UploadFile) -> dict:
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

@app.get("/health")
def root():
    return {"health" : "OK"}

@app.post("/upload", status_code=status.HTTP_201_CREATED)
async def upload_file(file: UploadFile = File(...)):
    """Upload single file"""
    return await _save_single_file(file)


@app.post("/upload/batch", status_code=status.HTTP_201_CREATED)
async def upload_files(files: List[UploadFile] = File(...)):
    """Upload multiple files in one request"""
    results = []
    for file in files:
        try:
            record = await _save_single_file(file)
            results.append({"status": "ok", **record})
        except HTTPException as e:
            results.append({
                "status": "error",
                "original_filename": file.filename,
                "detail": e.detail,
            })
    return {"results": results}


@app.get("/files")
async def list_files():
    """List metadata for all previously uploaded files"""
    store = _load_metadata()
    return {"count": len(store), "files": list(store.values())}


@app.get("/files/{file_id}")
async def get_file_metadata(file_id: str):
    """Retrieve metadata for a single file by its ID"""
    store = _load_metadata()
    record = store.get(file_id)
    if record is None:
        raise HTTPException(status_code=404, detail="File not found")
    return record


@app.delete("/files/{file_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_file(file_id: str):
    """Delete a file and its metadata"""
    store = _load_metadata()
    record = store.get(file_id)
    if record is None:
        raise HTTPException(status_code=404, detail="File not found")

    path = Path(record["path"])
    if path.exists():
        path.unlink()

    del store[file_id]
    _save_metadata(store)