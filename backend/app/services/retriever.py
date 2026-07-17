from typing import List, Dict

from app.services.embedder import embed_query
from app.services.supabase_client import supabase


def retrieve_relevant_chunks(question: str, top_k: int = 5) -> List[Dict]:
    
    query_embedding = embed_query(question)

    result = supabase.rpc(
        "match_chunks",
        {
            "query_embedding": query_embedding,
            "match_count": top_k,
        },
    ).execute()

    return result.data


def retrieve_relevant_chunks_for_document(
    question: str, document_id: str, top_k: int = 5
) -> List[Dict]:
    query_embedding = embed_query(question)

    result = supabase.rpc(
        "match_chunks_by_document",
        {
            "query_embedding": query_embedding,
            "filter_document_id": document_id,
            "match_count": top_k,
        },
    ).execute()

    return result.data


if __name__ == "__main__":
    
    test_question = "What is the Raft consensus algorithm?"
    results = retrieve_relevant_chunks(test_question, top_k=5)

    print(f"Question: {test_question}\n")
    for i, r in enumerate(results):
        print(f"--- Result {i} (similarity: {r['similarity']:.3f}) ---")
        print(f"document_id: {r['document_id']}, chunk_index: {r['chunk_index']}")
        print(r["content"][:200])
        print()
