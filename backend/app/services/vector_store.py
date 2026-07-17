from typing import List

from app.services.supabase_client import supabase

BATCH_SIZE = 100


def store_chunks(document_id: str, chunks: List[str], embeddings: List[List[float]]) -> int:
    
    if len(chunks) != len(embeddings):
        raise ValueError(
            f"chunks ({len(chunks)}) and embeddings ({len(embeddings)}) "
            f"must be the same length"
        )

    if not chunks:
        return 0

    rows = [
        {
            "document_id": document_id,
            "chunk_index": i,
            "content": chunk,
            "embedding": embedding,
        }
        for i, (chunk, embedding) in enumerate(zip(chunks, embeddings))
    ]

    for start in range(0, len(rows), BATCH_SIZE):
        batch = rows[start:start + BATCH_SIZE]
        supabase.table("chunks").insert(batch).execute()

    return len(rows)


def get_chunks_for_document(document_id: str) -> List[dict]:
    
    result = (
        supabase.table("chunks")
        .select("*")
        .eq("document_id", document_id)
        .order("chunk_index")
        .execute()
    )
    return result.data


def delete_chunks_for_document(document_id: str) -> None:
    
    supabase.table("chunks").delete().eq("document_id", document_id).execute()
