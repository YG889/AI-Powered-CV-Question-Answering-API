# CV Screener — AI-Powered Recruitment Tool

A full-stack AI application that lets recruiters upload a candidate's CV and get instant insights through natural language Q&A, automated summaries, and job description matching.

## Tech Stack

- **Frontend**: Next.js 15, React 19, Tailwind CSS v4
- **Backend**: Node.js, Express
- **AI**: LangChain, OpenAI GPT-4o-mini, OpenAI Embeddings
- **RAG**: MemoryVectorStore, RecursiveCharacterTextSplitter
- **PDF Parsing**: unpdf

## Project Structure

```
cv-screener/
├── backend/
│   ├── controllers/       # Request handlers
│   ├── routes/            # Express routes
│   ├── services/          # Business logic (PDF, RAG, AI)
│   ├── prompts/           # LLM prompt templates
│   ├── uploads/           # Temp file storage
│   └── server.js          # Entry point
└── frontend/
    ├── app/               # Next.js App Router
    ├── components/        # React components
    └── lib/               # API client
```

## Setup

### 1. Backend

```bash
cd backend
cp .env.example .env
# Add your OpenAI API key to .env
npm install
npm start
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

## API Routes

| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/upload-cv` | Upload PDF, parse, embed, summarize |
| POST | `/api/ask` | Q&A using RAG pipeline |
| POST | `/api/match-job` | Match CV against job description |
| GET | `/api/health` | Health check |

## Features

- **CV Upload**: Drag-and-drop PDF uploader with progress indicators
- **RAG Pipeline**: Chunks CV → embeds → stores in MemoryVectorStore
- **Candidate Q&A**: Answers grounded strictly in CV content
- **Evidence Chunks**: Shows retrieved passages for each answer
- **Candidate Summary**: Auto-generated profile (skills, experience, education)
- **Job Matching**: Score, strengths, gaps, and hiring recommendation
