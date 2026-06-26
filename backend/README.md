# Portfolio Backend — Django REST API

## Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate       # Windows: venv\Scripts\activate
pip install -r requirements.txt

# Copy env file and fill in values
cp .env.example .env

python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

## API Endpoints

| Endpoint | Description |
|----------|-------------|
| `GET /api/bio/` | Bio / personal info |
| `GET /api/education/` | Education records |
| `GET /api/skills/` | Skills list |
| `GET /api/experience/` | Work & academic experience |
| `GET /api/projects/` | Projects |
| `/admin/` | Django admin panel |

## Add Your Data

After running the server, go to `http://localhost:8000/admin/` and log in with your superuser credentials to add all portfolio data.

## Deploy to Railway

1. Push to GitHub
2. Connect repo to Railway
3. Add a PostgreSQL plugin in Railway
4. Set environment variables:
   - `SECRET_KEY` — a long random string
   - `DEBUG` — `False`
   - `ALLOWED_HOSTS` — `your-app.railway.app`
   - `DATABASE_URL` — auto-set by Railway Postgres plugin
   - `CORS_ALLOWED_ORIGINS` — `https://<student_id>.netlify.app`
5. Railway auto-detects Python and uses `Procfile`
