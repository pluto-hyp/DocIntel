# DocIntel.

**AI-Powered Intelligent Document Assistant & Knowledge Platform**  
*Turn your PDFs, research papers, lecture notes, and documents into an interactive AI knowledge base.*

![DocIntel AI Dashboard](https://cdn.dribbble.com/userupload/45788503/file/b1676f6d71c218be5825d216432d1398.png?resize=752x&vertical=center)  
*(inspired UI)*

## Overview.

DocIntel AI is a full-stack web application that allows users to **upload documents** and **chat with them intelligently** using **Retrieval-Augmented Generation (RAG)**. 

Ask natural language questions, get accurate answers with source citations, generate summaries, and manage your personal or team knowledge base — all in a modern, responsive interface.

Perfect for students, researchers, lawyers, or anyone overwhelmed by document overload.

### Why DocIntel AI?
- Reduces hallucination with grounded RAG responses
- Supports multi-document querying
- Built with modern 2026 tech stack
- Completely free to run locally using Ollama + open-source models

## Key Features.

### MVP Features
- User authentication (Email + Google OAuth)
- Secure document upload (PDF, TXT, DOCX, Markdown)
- Automatic document processing & chunking
- Interactive AI chat with source citations
- One-click AI summaries and key insights
- Personal document library with search & filters
- Chat history per document

### Advanced Features
- Multi-document querying across all uploads
- AI-generated summaries & bullet points
- Collaboration (share knowledge bases)
- Export responses as PDF/Markdown
- Analytics dashboard (usage stats)
- Responsive design + dark/light mode

## Tech Stack.

| Layer          | Technology                                      | Purpose |
|----------------|--------------------------------------------------|---------|
| **Frontend**   | Next.js 15 (App Router) + Tailwind CSS + Shadcn/UI | Modern, fast UI |
| **Backend**    | FastAPI (Python)                                 | AI-heavy backend |
| **Database**   | Supabase (PostgreSQL + pgvector)                 | Auth, storage & vectors |
| **Vector Store**| ChromaDB (local) or Pinecone/Supabase pgvector  | Embeddings storage |
| **AI Framework**| LangChain or LlamaIndex                         | RAG pipeline |
| **Embeddings** | sentence-transformers (all-MiniLM-L6-v2)        | Free & local |
| **LLM**        | Ollama (Llama 3.1 / Mistral) or Grok / OpenAI API | Local or cloud |
| **Authentication** | NextAuth.js or Clerk                          | Secure login |

**Alternative Stack**: Next.js + LangChain.js (full JavaScript/TypeScript)

## Architecture.

The core is a **classic RAG pipeline**:

1. Document Upload → Parsing & Chunking
2. Embedding generation
3. Storage in Vector Database
4. User Query → Semantic Retrieval → Context Injection → LLM Generation
5. Response with citations

![DocIntel RAG pipeline](https://miro.medium.com/v2/resize:fit:1200/1*eHoJ4Y5UAgt_T2YUSZ2D6Q.png)

## Installation & Setup.

### Prerequisites
- Node.js 20+
- Python 3.11+
- Git
- Ollama (recommended for local LLM)

### 1. Clone the repository
```bash
git clone https://github.com/pluto-hyp/docintel.git
cd docintel
```
### 2. Backend Setup (FastAPI)
```bash
cd backend
python -m venv venv
source venv/bin/activate    # Windows: venv\Scripts\activate
pip install -r requirements.txt

# Create .env file
cp .env.example .env
```
#### Required environment variables:
```bash
# LLM & Embeddings
OLLAMA_BASE_URL=http://localhost:11434
# or OPENAI_API_KEY=sk-...

# Database
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_key

# Optional
PINECONE_API_KEY=...
```
#### Run Ollama:
```bash
ollama pull llama3.1
ollama serve
```
#### Start backend:
```bash
uvicorn main:app --reload
```
### 3. Frontend Setup (Next.js)
```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```
*Open http://localhost:3000*
## Project Structure.
```bash
docintel/
├── frontend/               # Next.js app
│   ├── app/
│   ├── components/
│   └── lib/
├── backend/                # FastAPI
│   ├── app/
│   │   ├── routers/
│   │   ├── services/       # RAG logic
│   │   ├── models/
│   │   └── core/
│   └── requirements.txt
├── docs/
├── .env.example
└── README.md
```

## Development Roadmap.

- [x] Project setup & authentication
- [ ] Document upload & parsing
- [ ] RAG pipeline (chunking + embeddings)
- [ ] Chat interface with streaming
- [ ] Document library & history
- [ ] Summarization & insights
- [ ] Multi-document support
- [ ] Deployment (Vercel + Render/Railway)
- [ ] Advanced features & polish

## Deployment.
- *Frontend*: Vercel
- *Backend*: Render, Railway, or Fly.io
- *Database*: Supabase
- *Local-only*: Run everything with Ollama + ChromaDB

## License.
This project is licensed under the **MIT License — see the LICENSE file for details**.

## Acknowledgments.
- Built as a final-year bachelor project
- Inspired by modern RAG applications (LangChain, LlamaIndex)
- Thanks to the open-source community (Ollama, Supabase, Shadcn/UI)

---

<div align="center">

**Made with ❤️ for bachelor's students who want to build something impressive**

⭐ Star the repo if you like the project!

Any questions or feedback? Feel free to [open an issue](https://github.com/pluto-hyp/docintel/issues) or reach out.

</div>
