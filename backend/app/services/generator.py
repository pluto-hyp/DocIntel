import os
from typing import List, Dict

from dotenv import load_dotenv
from google import genai

load_dotenv()

GEMINI_API_KEY = os.environ["GEMINI_API_KEY"]
MODEL_NAME = os.environ["GEMINI_MODEL"]  

client = genai.Client(api_key=GEMINI_API_KEY)

PROMPT_TEMPLATE = """You are a helpful assistant. Answer the question based only on the context below.
If the answer is not in the context, say "I don't know."

Context: {context}

Question: {question}"""


def _build_context(chunks: List[Dict]) -> str:
    
    return "\n\n---\n\n".join(chunk["content"] for chunk in chunks)


def generate_answer(question: str, chunks: List[Dict]) -> str:
    
    if not chunks:
        return "I don't know."

    context = _build_context(chunks)
    prompt = PROMPT_TEMPLATE.format(context=context, question=question)

    response = client.models.generate_content(
        model=MODEL_NAME,
        contents=prompt,
    )

    return response.text


if __name__ == "__main__":
    
    from app.services.retriever import retrieve_relevant_chunks

    test_question = "What is the Raft consensus algorithm?"
    chunks = retrieve_relevant_chunks(test_question, top_k=5)

    print(f"Question: {test_question}\n")
    print(f"Retrieved {len(chunks)} chunks:\n")
    for i, c in enumerate(chunks):
        print(f"--- chunk {i} (similarity: {c['similarity']:.3f}) ---")
        print(c["content"])
        print()

    answer = generate_answer(test_question, chunks)
    print(f"Answer:\n{answer}")
