## AI Resume Analyzer

Upload a PDF resume, extract text, analyze it with AI, and browse results. The app provides a clean UI for uploads and a history of analyzed resumes.

### What’s inside

- Backend: FastAPI, SQLAlchemy, PostgreSQL, pdfplumber, Google Gemini (google-generativeai)
- Frontend: React (Vite), Tailwind CSS, shadcn-style components (Radix), sonner toasts
- Endpoints:
	- POST `/api/resumes/upload` — upload a PDF (multipart form-data, field: `file`)
	- GET `/api/resumes/` — list analyzed resumes
	- GET `/api/resumes/{id}` — full details for one resume

### Project structure

```
backend/
	app/
		main.py                # FastAPI app + CORS + routes
		routes/                # API routers
		controllers/           # Request handlers
		services/              # PDF extraction + Gemini analysis
		db/                    # Database model & session
	create_table.sql         # DB schema
frontend/                  # React + Vite + Tailwind UI
sample_data/               # Example PDFs
```

### Prerequisites

- Python 3.10+
- Node.js 18+
- PostgreSQL
- Google API key for Gemini (`GOOGLE_API_KEY`)

### Quick start

1) Backend

- Create `backend/.env` with your DB and Gemini settings:

```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=your_db
DB_USER=your_user
DB_PASSWORD=your_password
GOOGLE_API_KEY=your_google_api_key
```

- Create the tables (connect to your DB and run `backend/create_table.sql`).
- Start the API:

```bash
cd backend
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

2) Frontend

- Configure API base URL (optional, defaults to `http://localhost:8000`):

```
frontend/.env.local
VITE_API_BASE=http://localhost:8000
```

- Install and run:

```bash
cd frontend
npm install
npm run dev
```

Open the app at http://localhost:5173.

### Usage

- Upload tab: choose a PDF and submit; you’ll see analysis and a preview.
- History tab: browse previous analyses, view details in a modal.

### Notes

- CORS is enabled in the backend for local development.
- The backend stores structured analysis in PostgreSQL; raw/partial results may be saved if parsing fails.
- For production, harden CORS, secrets management, and error handling.

