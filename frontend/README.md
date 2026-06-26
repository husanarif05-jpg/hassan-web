# Portfolio Frontend — Next.js

## Setup

```bash
cd frontend
npm install

# Copy env and set your backend URL
cp .env.example .env.local
# Edit .env.local → NEXT_PUBLIC_API_URL=http://localhost:8000

npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deploy to Netlify

1. Install the Netlify Next.js plugin:
   ```bash
   npm install -D @netlify/plugin-nextjs
   ```

2. Push to GitHub

3. Connect repo to Netlify:
   - Build command: `npm run build`
   - Publish directory: `.next`

4. Set environment variable in Netlify dashboard:
   - `NEXT_PUBLIC_API_URL` = `https://your-app.railway.app`

5. The `netlify.toml` handles plugin configuration automatically.

6. Your site will be live at `<student_id>.netlify.app`
   - Go to Netlify → Site Settings → Domain → rename the site slug to your student ID
