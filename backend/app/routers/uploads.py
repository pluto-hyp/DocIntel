from typing import List
from fastapi import APIRouter, UploadFile, File, HTTPException, status, Depends

from app.config import FREE_TIER_MONTHLY_LIMIT
from app.storage import save_single_file, STORAGE_BUCKET
from app.services.parser import extract_text, ParsingError
from app.services.chunker import chunk_text
from app.services.embedder import embed_chunks
from app.services.vector_store import store_chunks
from app.services.supabase_client import (
    insert_document,
    update_document_status,
    get_all_documents,
    get_document,
    delete_document,
    count_documents_this_month,
    supabase,
)
from app.dependencies.auth import get_current_user_id

router = APIRouter(prefix="", tags=["uploads"])


async def _process_and_store(record: dict, user_id: str) -> dict:
    document_id = insert_document(record, user_id)

    try:
        text = extract_text(record["content_bytes"], record["extension"])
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
        "chunks_created": chunks_stored,
    }


@router.post("/upload", status_code=status.HTTP_201_CREATED)
async def upload_file(
    file: UploadFile = File(...),
    user_id: str = Depends(get_current_user_id),
):
    current_count = count_documents_this_month(user_id)
    if current_count >= FREE_TIER_MONTHLY_LIMIT:
        raise HTTPException(
            status_code=403,
            detail=(
                f"You've reached your {FREE_TIER_MONTHLY_LIMIT} document/month "
                f"limit on the Free plan. Upgrade to Pro for unlimited uploads."
            ),
        )

    record = await save_single_file(file, user_id)
    return await _process_and_store(record, user_id)


@router.post("/upload/batch", status_code=status.HTTP_201_CREATED)
async def upload_files(
    files: List[UploadFile] = File(...),
    user_id: str = Depends(get_current_user_id),
):
    current_count = count_documents_this_month(user_id)
    results = []

    for file in files:
        if current_count >= FREE_TIER_MONTHLY_LIMIT:
            results.append({
                "status": "error",
                "original_filename": file.filename,
                "detail": f"Monthly limit of {FREE_TIER_MONTHLY_LIMIT} documents reached.",
            })
            continue

        try:
            record = await save_single_file(file, user_id)
            result = await _process_and_store(record, user_id)
            results.append({"status": "ok", **result})
            current_count += 1
        except HTTPException as e:
            results.append({
                "status": "error",
                "original_filename": file.filename,
                "detail": e.detail,
            })

    return {"results": results}


@router.get("/files")
async def list_files(user_id: str = Depends(get_current_user_id)):
    documents = get_all_documents(user_id)
    return {"count": len(documents), "files": documents}


@router.get("/files/{file_id}")
async def get_file_metadata(
    file_id: str,
    user_id: str = Depends(get_current_user_id),
):
    document = get_document(file_id, user_id)
    if document is None:
        raise HTTPException(status_code=404, detail="File not found")
    return document


@router.delete("/files/{file_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_file(
    file_id: str,
    user_id: str = Depends(get_current_user_id),
):
    document = get_document(file_id, user_id)
    if document is None:
        raise HTTPException(status_code=404, detail="File not found")

    supabase.storage.from_(STORAGE_BUCKET).remove([document["storage_path"]])
    delete_document(file_id, user_id)
