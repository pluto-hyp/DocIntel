from typing import List

from fastapi import APIRouter, UploadFile, File, HTTPException, status

from app.storage import save_single_file, get_metadata_store, delete_file_record

router = APIRouter(prefix="", tags=["uploads"])


@router.post("/upload", status_code=status.HTTP_201_CREATED)
async def upload_file(file: UploadFile = File(...)):
    """Upload a single file."""
    return await save_single_file(file)


@router.post("/upload/batch", status_code=status.HTTP_201_CREATED)
async def upload_files(files: List[UploadFile] = File(...)):
    """Upload multiple files in one request."""
    results = []
    for file in files:
        try:
            record = await save_single_file(file)
            results.append({"status": "ok", **record})
        except HTTPException as e:
            results.append({
                "status": "error",
                "original_filename": file.filename,
                "detail": e.detail,
            })
    return {"results": results}


@router.get("/files")
async def list_files():
    store = get_metadata_store()
    return {"count": len(store), "files": list(store.values())}


@router.get("/files/{file_id}")
async def get_file_metadata(file_id: str):
    store = get_metadata_store()
    record = store.get(file_id)
    if record is None:
        raise HTTPException(status_code=404, detail="File not found")
    return record


@router.delete("/files/{file_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_file(file_id: str):
    delete_file_record(file_id)