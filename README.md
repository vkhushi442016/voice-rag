````markdown
# Voice RAG Chatbot

A modern **Voice-enabled Retrieval-Augmented Generation (RAG)** application that allows users to upload PDF documents, ask questions using text or voice, retrieve the most relevant information using ChromaDB embeddings, and receive AI-generated answers with voice responses.

---

## ✨ Features

- Upload PDF documents
- Automatic PDF text extraction and chunking
- Semantic search using vector embeddings
- AI-powered question answering using Ollama
- Voice input using Web Speech API
- Voice output using Speech Synthesis API
- Modern ChatGPT-inspired interface
- Fast document retrieval with ChromaDB
- Responsive UI built with React + Tailwind CSS

---

## 🛠 Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- Axios
- Lucide React Icons

### Backend
- Node.js
- Express.js
- Multer
- pdfjs-dist

### AI & Vector Database
- Ollama
- nomic-embed-text
- llama3
- ChromaDB (Docker)

---

## Architecture

```
                Upload PDF
                     │
                     ▼
              PDF Extraction
                     │
                     ▼
               Text Chunking
                     │
                     ▼
          Ollama Embedding Model
                     │
                     ▼
                ChromaDB Store
                     │
──────────────────────────────────────────────
                     │
              User Question
                     │
          (Text or Voice Input)
                     │
                     ▼
          Generate Question Embedding
                     │
                     ▼
          Retrieve Similar Chunks
                     │
                     ▼
               Ollama LLM
                     │
                     ▼
              AI Generated Answer
                     │
             Voice + Text Response


#  Installation

## Clone Repository

```bash
git clone https://github.com/yourusername/voice-rag.git

cd voice-rag
```

---

# Backend Setup

```bash
cd backend

npm install
```

Create a `.env`

```env
PORT=5000

OLLAMA_URL=http://localhost:11434

CHROMA_URL=http://localhost:8000
```

Run the backend

```bash
node server.js
```

---

# Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

---

# Start ChromaDB

Using Docker

```bash
docker run -d \
-p 8000:8000 \
--name chromadb \
chromadb/chroma
```

If already created

```bash
docker start chromadb
```

---

# Install Ollama

Download

https://ollama.com

Pull required models

```bash
ollama pull llama3

ollama pull nomic-embed-text
```

Run Ollama

```bash
ollama serve
```

---

# Usage

### Step 1

Start ChromaDB

```bash
docker start chromadb
```

### Step 2

Run Ollama

```bash
ollama serve
```

### Step 3

Run Backend

```bash
node server.js
```

### Step 4

Run Frontend

```bash
npm run dev
```

### Step 5

Open

```
http://localhost:5173
```

### Step 6

Upload a PDF

### Step 7

Ask questions using:

- Keyboard
- Microphone

The chatbot retrieves relevant document chunks and answers your questions.

---

# Voice Features

### Voice Input

Uses the browser's Web Speech API for speech recognition.

### Voice Output

Uses Speech Synthesis API to read AI responses aloud.

## ⭐ If you found this project useful, consider giving it a star on GitHub!
````
