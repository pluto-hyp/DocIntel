from typing import List

from pydantic import BaseModel


class ChatRequest(BaseModel):
    document_id: str
    question: str


class Source(BaseModel):
    chunk_index: int
    similarity: float
    excerpt: str


class ChatResponse(BaseModel):
    answer: str
    sources: List[Source]
