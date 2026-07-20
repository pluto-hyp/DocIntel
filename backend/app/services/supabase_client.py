import os
from typing import List

from dotenv import load_dotenv
from supabase import create_client, Client

load_dotenv()

SUPABASE_URL = os.environ["SUPABASE_URL"]
SUPABASE_SERVICE_KEY = os.environ["SUPABASE_SERVICE_KEY"]

supabase: Client = create_client(SUPABASE_URL, SUPABASE_SERVICE_KEY)


def insert_document(record: dict, user_id: str) -> str:
    result = supabase.table("documents").insert({
        "original_filename": record["original_filename"],
        "stored_filename": record["stored_filename"],
        "content_type": record.get("content_type"),
        "extension": record["extension"],
        "size_bytes": record["size_bytes"],
        "status": "uploaded",
        "auth_user_id": user_id,
    }).execute()

    return result.data[0]["id"]


def update_document_status(document_id: str, status: str) -> None:
    supabase.table("documents").update({"status": status}).eq("id", document_id).execute()


def get_all_documents(user_id: str) -> List[dict]:
    result = (
        supabase.table("documents")
        .select("*")
        .eq("auth_user_id", user_id)
        .order("uploaded_at", desc=True)
        .execute()
    )
    return result.data


def get_document(document_id: str, user_id: str) -> dict | None:
    result = (
        supabase.table("documents")
        .select("*")
        .eq("id", document_id)
        .eq("auth_user_id", user_id)
        .execute()
    )
    return result.data[0] if result.data else None


def delete_document(document_id: str, user_id: str) -> None:
    supabase.table("documents").delete().eq("id", document_id).eq("auth_user_id", user_id).execute()


def delete_auth_user(user_id: str) -> None:
    """
    Deletes the user from Supabase Auth. Their documents and chunks are
    removed automatically via the ON DELETE CASCADE on auth_user_id set
    up back in Step 4 — no separate cleanup needed here.
    """
    supabase.auth.admin.delete_user(user_id)
