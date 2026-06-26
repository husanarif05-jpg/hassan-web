# Dynamic Portfolio — Django REST API + Next.js

## Project Structure

```
portfolio/
├── backend/     # Django REST API → Railway
└── frontend/    # Next.js → Netlify (<student_id>.netlify.app)
```

## Quick Start

### 1. Backend
```bash
cd backend
python -m venv venv && source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env          # fill in values
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver    # runs on :8000
```

### 2. Frontend
```bash
cd frontend
npm install
cp .env.example .env.local    # set NEXT_PUBLIC_API_URL=http://localhost:8000
npm run dev                   # runs on :3000
```

### 3. Add Your Data
Visit `http://localhost:8000/admin/` → add Bio, Education, Skills, Experience, Projects

## API Endpoints

```
GET /api/bio/
GET /api/education/
GET /api/skills/
GET /api/experience/
GET /api/projects/
```

## Deployment

| Service | Platform | URL Format |
|---------|----------|------------|
| Backend | Railway | `https://your-app.railway.app` |
| Frontend | Netlify | `https://<student_id>.netlify.app` |

See `backend/README.md` and `frontend/README.md` for detailed deployment steps.
