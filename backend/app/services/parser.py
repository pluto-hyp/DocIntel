import io
from pathlib import Path

import fitz  # PyMuPDF
from docx import Document
from app.models.parsing_error import ParsingError



def extract_text(content: bytes, extension: str) -> str:
    ext = extension.lower()

    if ext == ".pdf":
        return _extract_pdf(content)
    elif ext == ".docx":
        return _extract_docx(content)
    elif ext == ".txt":
        return _extract_txt(content)
    else:
        raise ParsingError(f"Unsupported file type: '{ext}'")


def _extract_pdf(content: bytes) -> str:
    try:
        text_parts = []
        with fitz.open(stream=content, filetype="pdf") as doc:
            for page in doc:
                text_parts.append(page.get_text())
        return "\n".join(text_parts).strip()
    except Exception as e:
        raise ParsingError(f"Failed to parse PDF: {e}") from e


def _extract_docx(content: bytes) -> str:
    try:
        doc = Document(io.BytesIO(content))
        paragraphs = [p.text for p in doc.paragraphs]

        for table in doc.tables:
            for row in table.rows:
                for cell in row.cells:
                    if cell.text.strip():
                        paragraphs.append(cell.text)

        return "\n".join(p for p in paragraphs if p.strip()).strip()
    except Exception as e:
        raise ParsingError(f"Failed to parse DOCX: {e}") from e


def _extract_txt(content: bytes) -> str:
    for encoding in ("utf-8", "utf-16", "latin-1"):
        try:
            return content.decode(encoding).strip()
        except UnicodeDecodeError:
            continue
    return content.decode("utf-8", errors="replace").strip()
