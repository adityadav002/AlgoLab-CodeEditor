# ALGO-Lab — Online Code Editor & DSA Learning Platform

ALGO-Lab is a Docker-powered online IDE and Competitive Programming learning platform. It combines isolated multi-language code execution (C++17, Python, JavaScript, Java), a live HTML/CSS/JS Frontend Compiler, an AI DSA Assistant, and a structured DSA & Competitive Programming Guide built around 339 curated problems.

---

## Features

### 1. Multi-Language Playground (`/playground`)
- **Isolated Docker Execution:** Runs C++17, Python, JavaScript, and Java inside dedicated containers (`cpp-runner`, `python-runner`, `js-runner`, `java-runner`).
- **Async Queue Processing:** Uses Express + BullMQ + Redis (`worker` service) so code compilation and execution run asynchronously.
- **Monaco Editor:** Syntax highlighting, customizable font size, word wrap, tab size, keyboard shortcuts, and `localStorage` auto-save.
- **Developer Tools:** Custom `stdin` input, templates & snippets modal, file upload/download, and a built-in AI DSA Assistant.

### 2. DSA & Competitive Programming Guide (`/cp-guide`)
- **Learning Dashboard:** Tracks overall completion, topic-wise progress across 16 sections (`A`–`P`), recently studied problems, and bookmarks.
- **4-Tier Learning Roadmap:** Guides progression from Foundations (Arrays, Two Pointers, Sliding Window, Binary Search, Strings) through Graphs, Dynamic Programming, Bit Manipulation, and Segment/Fenwick Trees.
- **Problem Library (339 Problems):** Searchable and filterable by topic, difficulty (`Easy`, `Medium`, `Hard`), pattern (168 tags), and completion status (`Not Started`, `Attempted`, `Solved`, `Review Needed`).
- **Problem Study View:** Structured explanations (intuition, optimal approach, complexity, dry run, edge cases, correctness) paired with syntax-highlighted C++17 solutions and copy-to-clipboard support.
- **Patterns & Complexity Reference:** Dedicated guides for 12 core problem-solving patterns and quick-reference tables for sorting, graph algorithms, C++ STL containers, and bitwise operations.

### 3. Frontend Compiler (`/frontend-compiler`)
- Side-by-side HTML, CSS, and JavaScript editors with live preview and ZIP project download.

---

## Tech Stack

- **Frontend:** React 19, Vite 7, React Router, Monaco Editor, Lucide Icons
- **Backend & Worker:** Node.js 18, Express, BullMQ, Redis, Google Generative AI (`@google/generative-ai`)
- **Containers:** Docker & Docker Compose (`redis`, `backend`, `worker`, `cpp-runner`, `python-runner`, `js-runner`, `java-runner`)

---

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (must be running before starting backend services)
- Git

---

## Getting Started

### 1. Clone the Repository
```bash
git clone https://github.com/adityadav002/AlgoLab-CodeEditor.git
cd AlgoLab-CodeEditor
```

### 2. Configure Environment Variables (Optional for AI DSA Bot)
Create `backend/.env` if you want to enable the Gemini-powered DSA Assistant:
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

### 3. Install & Start the Frontend
Open **Terminal 1** in the project root:
```bash
cd frontend
npm install
npm run dev
```
The frontend will be available at **http://localhost:5173/**.

### 4. Build & Start Backend + Docker Runners
Make sure **Docker Desktop** is running, then open **Terminal 2** in the project root:
```bash
docker compose up --build
```
Or run in detached (background) mode:
```bash
docker compose up -d --build
```

This starts all 7 containers:
- `redis` (port `6379`)
- `backend` (port `4000`)
- `worker`
- `cpp-runner`, `python-runner`, `js-runner`, `java-runner`

---

## Useful Commands

### Docker Compose
```bash
# Start containers (rebuild if Dockerfiles changed)
docker compose up -d --build

# Start already-built containers without rebuilding
docker compose up -d

# View running containers
docker compose ps

# View logs for a specific service (e.g. backend or worker)
docker compose logs -f backend
docker compose logs -f worker

# Stop and remove containers
docker compose down
```

### Frontend
```bash
# Run development server
npm --prefix frontend run dev

# Build for production
npm --prefix frontend run build

# Run ESLint
npm --prefix frontend run lint

# Regenerate CP Guide JSON index & problem files from DSA_Problem/
node frontend/scripts/generateDsaData.mjs
```

---

## Project Structure

```text
CodeEditor/
├── backend/                 # Express API, BullMQ queue, language runner helpers
├── worker/                  # Background worker executing queued code jobs
├── runner/                  # Dockerfiles for C++, Python, JS, and Java runners
├── frontend/                # React + Vite application
│   ├── public/dsa-problems/ # Generated per-problem JSON payloads (339 files)
│   ├── scripts/             # generateDsaData.mjs
│   └── src/
│       ├── components/      # Editor, Output, Modals, Navbar, CP Guide views
│       ├── data/            # dsaIndex.json, topics, patterns, algorithm tables
│       ├── hooks/           # useLocalStorage, useDsaProgress, keyboard shortcuts
│       └── pages/           # Home, Playground, FrontendCompiler, CpGuide
├── DSA_Problem/             # Read-only source DSA problems, solutions & metadata
└── docker-compose.yml       # Multi-container orchestration
```

