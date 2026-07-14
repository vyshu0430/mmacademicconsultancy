# MM Academic Consultancy

MM Academic Consultancy is a premium, corporate one-page academic consultancy web application designed for research scholars, postgraduates, and professors. It is built in Next.js 16 (App Router), Tailwind CSS v4, TypeScript, and Framer Motion, integrated with a FastAPI backend, PostgreSQL, and SMTP background email notifications.

---

## Folder Structure

```
├── /frontend               # Next.js 16 Client Portal
│   ├── /src
│   │   ├── /app            # App router paths (Layout, Main Page, Admin Panels)
│   │   ├── /components     # Reusable layout system (Container, Card, Buttons)
│   │   ├── /sections       # Modular page sections (Hero, About, Services, FAQ, Contact)
│   │   ├── /constants      # Central text configs and datasets
│   │   ├── /animations     # Framer Motion transitions
│   │   ├── /hooks          # Custom state hooks (useScroll)
│   │   └── /utils          # Helper functions (cn styling)
│   ├── Dockerfile
│   └── vercel.json
│
├── /backend                # FastAPI Microservices Backend
│   ├── /app
│   │   ├── /api            # REST API endpoints (Inquiry, Leads, Login)
│   │   ├── /core           # Configurations, Database models, SMTP Mailers, security JWT helpers
│   │   ├── /models         # SQLAlchemy schemas
│   │   └── /schemas        # Pydantic input-output validators
│   ├── Dockerfile
│   ├── requirements.txt
│   └── main.py
│
└── docker-compose.yml       # Orchestrated multi-container config
```

---

## Getting Started (Local Development)

### 1. Start the FastAPI Backend
Ensure Python 3.12 is installed. Navigate to the `backend/` directory and run:
```bash
# Install dependencies
pip install -r requirements.txt

# Start backend server
python main.py
```
- Local REST API endpoints: [http://localhost:8000](http://localhost:8000)
- Interactive Swagger Docs: [http://localhost:8000/docs](http://localhost:8000/docs)

### 2. Start the Next.js Frontend
Open a new terminal, navigate to the `frontend/` directory and run:
```bash
# Install packages
npm install

# Run hot-reloading development server
npm run dev
```
- Client Portal Website: [http://localhost:3000](http://localhost:3000)
- Admin Login (Credentials: `admin@mmacademicconsultancy.com` / `Admin@123`): [http://localhost:3000/admin/login](http://localhost:3000/admin/login)
- Admin Dashboard Console: [http://localhost:3000/admin/dashboard](http://localhost:3000/admin/dashboard)

---

## Production Deployment Checklist

### Frontend (Vercel)
- [ ] Sign in to Vercel and import the `/frontend` subfolder.
- [ ] Define the environment variable `NEXT_PUBLIC_API_URL` pointing to your deployed Render backend (e.g. `https://mm-backend.onrender.com/api/v1`).
- [ ] Click **Deploy**. Vercel will process the Next.js build automatically.

### Backend (Render / Docker)
- [ ] Connect your repository to Render.
- [ ] Select **Web Service**, choosing Docker as the environment (it reads the `Dockerfile` inside `/backend` automatically).
- [ ] Configure Environment Variables under settings:
  - `DATABASE_URL` (PostgreSQL Connection String)
  - `SMTP_USER` and `SMTP_PASSWORD` (For automated confirmation mailing)
- [ ] Click **Deploy**. Render will build and launch the container on port 8000.
