import logging
from typing import List
from sentence_transformers import SentenceTransformer

logger = logging.getLogger(__name__)

MODEL_NAME = "all-MiniLM-L6-v2"
EMBEDDING_DIM = 384  # must match the vector(384) column in your chunks table

_model: SentenceTransformer | None = None


def _get_model() -> SentenceTransformer:
    """Lazy-load the model once and reuse it across calls, since loading
    is the expensive part (a few hundred MB, seconds of load time)."""
    global _model
    if _model is None:
        logger.info("Loading embedding model '%s'...", MODEL_NAME)
        _model = SentenceTransformer(MODEL_NAME)
    return _model


def embed_chunks(chunks: List[str], batch_size: int = 32) -> List[List[float]]:
    if not chunks:
        return []

    model = _get_model()

    # normalize_embeddings=True makes cosine similarity and dot product
    # equivalent, which matches the vector_cosine_ops index on the chunks table
    vectors = model.encode(
        chunks,
        batch_size=batch_size,
        normalize_embeddings=True,
        show_progress_bar=False,
        convert_to_numpy=True,
    )

    if vectors.shape[1] != EMBEDDING_DIM:
        raise ValueError(
            f"Model produced {vectors.shape[1]}-dim embeddings, "
            f"expected {EMBEDDING_DIM}. Check your Supabase 'embedding' "
            f"column matches this model's output dimension."
        )

    return vectors.tolist()


def embed_query(query: str) -> List[float]:
    return embed_chunks([query])[0]
    