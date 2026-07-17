from typing import List
from fastapi import APIRouter, UploadFile, File, HTTPException, status

from app.config import UPLOAD_DIR
from app.storage import save_single_file
from app.services.parser import extract_text, ParsingError
from app.services.chunker import chunk_text
from app.services.embedder import embed_chunks
from app.services.supabase_client import (
    insert_document,
    update_document_status,
    get_all_documents,
    get_document,
    delete_document,
)

from app.services.vector_store import store_chunks

router = APIRouter(prefix="", tags=["uploads"])


async def _process_and_store(record: dict) -> dict:
    document_id = insert_document(record)

    try:
        text = extract_text(record["path"])
        chunks = chunk_text(text)

        if not chunks:
            update_document_status(document_id, "failed")
            raise HTTPException(
                status_code=422,
                detail=f"No extractable text found in '{record['original_filename']}'",
            )

        embeddings = embed_chunks(chunks)
        chunks_stored = store_chunks(document_id, chunks, embeddings)
        update_document_status(document_id, "embedded")

    except ParsingError as e:
        update_document_status(document_id, "failed")
        raise HTTPException(status_code=422, detail=str(e))
    except HTTPException:
        raise
    except Exception as e:
        update_document_status(document_id, "failed")
        raise HTTPException(status_code=500, detail=f"Processing failed: {e}")

    return {
        "document_id": document_id,
        "original_filename": record["original_filename"],
        "chunks_created": len(chunks),
    }


@router.post("/upload", status_code=status.HTTP_201_CREATED)
async def upload_file(file: UploadFile = File(...)):
    record = await save_single_file(file)
    return await _process_and_store(record)


@router.post("/upload/batch", status_code=status.HTTP_201_CREATED)
async def upload_files(files: List[UploadFile] = File(...)):
    results = []
    for file in files:
        try:
            record = await save_single_file(file)
            result = await _process_and_store(record)
            results.append({"status": "ok", **result})
        except HTTPException as e:
            results.append({
                "status": "error",
                "original_filename": file.filename,
                "detail": e.detail,
            })
    return {"results": results}


@router.get("/files")
async def list_files():
    documents = get_all_documents()
    return {"count": len(documents), "files": documents}


@router.get("/files/{file_id}")
async def get_file_metadata(file_id: str):
    document = get_document(file_id)
    if document is None:
        raise HTTPException(status_code=404, detail="File not found")
    return document


@router.delete("/files/{file_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_file(file_id: str):
    document = get_document(file_id)
    if document is None:
        raise HTTPException(status_code=404, detail="File not found")

    path = UPLOAD_DIR / document["stored_filename"]
    if path.exists():
        path.unlink()

    delete_document(file_id)
