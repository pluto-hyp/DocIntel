from fastapi import APIRouter, HTTPException, Depends

from app.models.chats import ChatRequest, Source, ChatResponse
from app.services.retriever import retrieve_relevant_chunks_for_document
from app.services.generator import generate_answer
from app.services.supabase_client import get_document
from app.dependencies.auth import get_current_user_id

router = APIRouter(prefix="", tags=["chat"])


@router.post("/chat", response_model=ChatResponse)
async def chat(
    request: ChatRequest,
    user_id: str = Depends(get_current_user_id),
):
    document = get_document(request.document_id, user_id)
    if document is None:
        raise HTTPException(status_code=404, detail="Document not found")

    chunks = retrieve_relevant_chunks_for_document(
        question=request.question,
        document_id=request.document_id,
        top_k=5,
    )

    answer = generate_answer(request.question, chunks)

    sources = [
        Source(
            chunk_index=c["chunk_index"],
            similarity=round(c["similarity"], 3),
            excerpt=c["content"][:200] + ("..." if len(c["content"]) > 200 else ""),
        )
        for c in chunks
    ]

    return ChatResponse(answer=answer, sources=sources)
