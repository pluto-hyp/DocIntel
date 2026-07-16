from pathlib import Path

import fitz  # PyMuPDF
from docx import Document


class ParsingError(Exception):
    """Raised when a file can't be parsed into text"""


def extract_text(file_path: str | Path) -> str:
    path = Path(file_path)
    if not path.exists():
        raise FileNotFoundError(f"File not found: {path}")

    ext = path.suffix.lower()

    if ext == ".pdf":
        return _extract_pdf(path)
    elif ext == ".docx":
        return _extract_docx(path)
    elif ext == ".txt":
        return _extract_txt(path)
    else:
        raise ParsingError(f"Unsupported file type: '{ext}'")


def _extract_pdf(path: Path) -> str:
    try:
        text_parts = []
        with fitz.open(path) as doc:
            for page in doc:
                text_parts.append(page.get_text())
        return "\n".join(text_parts).strip()
    except Exception as e:
        raise ParsingError(f"Failed to parse PDF '{path.name}': {e}") from e


def _extract_docx(path: Path) -> str:
    try:
        doc = Document(path)
        paragraphs = [p.text for p in doc.paragraphs]

        for table in doc.tables:
            for row in table.rows:
                for cell in row.cells:
                    if cell.text.strip():
                        paragraphs.append(cell.text)

        return "\n".join(p for p in paragraphs if p.strip()).strip()
    except Exception as e:
        raise ParsingError(f"Failed to parse DOCX '{path.name}': {e}") from e


def _extract_txt(path: Path) -> str:
    try:
        for encoding in ("utf-8", "utf-16", "latin-1"):
            try:
                return path.read_text(encoding=encoding).strip()
            except UnicodeDecodeError:
                continue
        return path.read_text(encoding="utf-8", errors="replace").strip()
    except Exception as e:
        raise ParsingError(f"Failed to parse TXT '{path.name}': {e}") from e
