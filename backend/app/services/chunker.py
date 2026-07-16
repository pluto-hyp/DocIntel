import logging
from typing import List
from langchain_text_splitters import RecursiveCharacterTextSplitter

logger = logging.getLogger(__name__)

try:
    import tiktoken
    _ENCODING = tiktoken.get_encoding("cl100k_base")
except Exception as e:
    logger.warning(
        "tiktoken encoding unavailable (%s); falling back to approximate "
        "token counting. Chunk sizes will be less precise.", e
    )
    _ENCODING = None


def _token_length(text: str) -> int:
    if _ENCODING is not None:
        return len(_ENCODING.encode(text))
    return max(1, len(text) // 4)


def chunk_text(
    text: str,
    chunk_size: int = 500,
    chunk_overlap: int = 50,
) -> List[str]:
    if not text or not text.strip():
        return []

    splitter = RecursiveCharacterTextSplitter(
        chunk_size=chunk_size,
        chunk_overlap=chunk_overlap,
        length_function=_token_length,
        separators=["\n\n", "\n", ". ", " ", ""],
    )

    return splitter.split_text(text)
    