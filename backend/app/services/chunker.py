from typing import List

import tiktoken
from langchain.text_splitter import RecursiveCharacterTextSplitter

_ENCODING = tiktoken.get_encoding("cl100k_base")


def _token_length(text: str) -> int:
    return len(_ENCODING.encode(text))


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