import os
from typing import List

from dotenv import load_dotenv
from supabase import create_client, Client

load_dotenv()

SUPABASE_URL = os.environ["SUPABASE_URL"]
SUPABASE_SERVICE_KEY = os.environ["SUPABASE_SERVICE_KEY"]

supabase: Client = create_client(SUPABASE_URL, SUPABASE_SERVICE_KEY)


def insert_document(record: dict) -> str:
    result = supabase.table("documents").insert({
        "original_filename": record["original_filename"],
        "stored_filename": record["stored_filename"],
        "content_type": record.get("content_type"),
        "extension": record["extension"],
        "size_bytes": record["size_bytes"],
        "status": "uploaded",
    }).execute()

    return result.data[0]["id"]


def insert_chunks(document_id: str, chunks: List[str], embeddings: List[List[float]]) -> None:
    if len(chunks) != len(embeddings):
        raise ValueError("chunks and embeddings must be the same length")

    rows = [
        {
            "document_id": document_id,
            "chunk_index": i,
            "content": chunk,
            "embedding": embedding,
        }
        for i, (chunk, embedding) in enumerate(zip(chunks, embeddings))
    ]

    supabase.table("chunks").insert(rows).execute()


def update_document_status(document_id: str, status: str) -> None:
    supabase.table("documents").update({"status": status}).eq("id", document_id).execute()


def get_all_documents() -> List[dict]:
    result = supabase.table("documents").select("*").order("uploaded_at", desc=True).execute()
    return result.data


def get_document(document_id: str) -> dict | None:
    result = supabase.table("documents").select("*").eq("id", document_id).execute()
    return result.data[0] if result.data else None


def delete_document(document_id: str) -> None:
    supabase.table("documents").delete().eq("id", document_id).execute()
