# 🧠 Felto — Mood-Activity Recommender

Felto is a modern fullstack web application designed to help users track their mental well-being and receive personalized activity recommendations (like box breathing, journaling, nature walks, and yoga) based on their current mood and emotional intensity.

The application features a Python FastAPI backend leveraging PostgreSQL, and a Next.js frontend built with React 19 and Tailwind CSS.

---

## 📖 Table of Contents
1. [Tech Stack](#-tech-stack)
2. [Project Architecture](#-project-architecture)
3. [Database Schema](#-database-schema)
4. [Recommendation Rule Engine](#-recommendation-rule-engine)
5. [Getting Started](#-getting-started)
   - [Prerequisites](#prerequisites)
   - [Backend Setup](#backend-setup)
   - [Frontend Setup](#frontend-setup)
6. [API Reference](#-api-reference)
7. [Database Migrations & Seeding](#-database-migrations--seeding)

---

## 🛠 Tech Stack

### Backend
* **Framework:** [FastAPI](https://fastapi.tiangolo.com/) (Python 3.10+)
* **Database & ORM:** PostgreSQL, [SQLAlchemy 2.0](https://www.sqlalchemy.org/) (Async Engine via `asyncpg`)
* **Migrations:** [Alembic](https://alembic.sqlalchemy.org/)
* **Authentication:** JWT (JSON Web Tokens), Google OAuth Client

### Frontend
* **Framework:** [Next.js 15+](https://nextjs.org/) (App Router, React 19)
* **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
* **State & Forms:** [React Hook Form](https://react-hook-form.com/), [Zod](https://zod.dev/) (Validation)
* **Components:** Radix UI / Base UI, Shadcn UI
* **Interactions & Animations:** [Motion](https://motion.dev/) (formerly Framer Motion), Lucide Icons
* **Charts & Analytics:** [Recharts](https://recharts.org/)
* **HTTP Client:** Axios

---

## 📂 Project Architecture

A clean representation of the workspace structure (excluding transient folders like `node_modules`, `.venv`, and `.next`):

```text
mood-activity/
├── backend/
│   ├── alembic/              # SQL database migration history
│   ├── app/
│   │   ├── api/routes/       # API router controllers (auth, users, recommend)
│   │   ├── core/             # Configuration & security setups (JWT, CORS, environments)
│   │   ├── database.py       # Async SQLAlchemy session management
│   │   ├── main.py           # Application entrypoint & FastAPI setup
│   │   ├── models.py         # SQLAlchemy DB models (User, Activity, MoodSession, etc.)
│   │   ├── rules.py          # Static Recommendation engine logic
│   │   ├── schemas/          # Pydantic data validation schemas
│   │   └── services/         # Database and auth services & database seeding scripts
│   ├── .env                  # Backend environment configurations
│   └── requirements.txt      # Python backend dependencies
├── frontend/
│   ├── app/                  # Next.js App Router pages (login, register, profile, contact)
│   ├── components/           # Reusable UI components & shadcn visual widgets
│   ├── contexts/             # Client-side React contexts (e.g., AuthContext)
│   ├── hooks/                # Custom React hooks (e.g. useRecommendations)
│   ├── lib/                  # Helper utilities and custom Axios configuration
│   ├── schemas/              # Zod validation schemas (login, signUp validation)
│   ├── services/             # API services (authService)
│   ├── .env.local            # Frontend environment configurations
│   └── package.json          # Node dependencies & package runner scripts
└── README.md                 # Project documentation
```

---

## 🗄 Database Schema

The database uses PostgreSQL with SQLAlchemy for relationship mapping. The primary models include:

1. **`User`**: Account details (ID, email, name, hashed password).
2. **`Activity`**: Recommendation items (Yoga, Meditation, Nature Walk, Study) with category, duration, and intensity attributes.
3. **`MoodSession`**: Logged user session matching mood & intensity state with user feedback post-session rating.
4. **`SessionActivity`**: Connection table tracking recommended activities and whether the user opened/completed them.
5. **`MoodRule`**: Optional persistence table for defining priority-based recommendations.

```mermaid
erDiagram
    users ||--o{ mood_sessions : has
    mood_sessions ||--o{ session_activities : contains
    activities ||--o{ session_activities : references
    
    users {
        uuid id PK
        string name
        string email UK
        string password_hash
        datetime created_at
    }
    activities {
        uuid id PK
        string name
        string category
        text description
        int duration_minutes
        string intensity_level
        datetime created_at
    }
    mood_sessions {
        uuid id PK
        uuid user_id FK
        string mood
        int intensity
        int post_mood_rating
        datetime created_at
    }
    session_activities {
        uuid id PK
        uuid session_id FK
        uuid activity_id FK
        boolean was_recommended
        boolean was_opened
        boolean was_completed
        int rank_shown
        datetime interacted_at
    }
```

---

## 🎛 Recommendation Rule Engine

Recommendations are calculated dynamically using `backend/app/rules.py` based on the logged mood (e.g., *happy, calm, sad, anxious, tired, focused, stressed*) and intensity ranking (`1` to `5`).

* **Anxious (Intensity 5):** Recommends grounding, deep breathing exercises, and yoga.
* **Tired (Intensity 5):** Recommends rest, meditation, and box breathing.
* **Focused (Intensity 5):** Recommends deep study blocks, exercise, and creative sketching.

Activities within these categories are randomized upon request to ensure variety.

---

## 🚀 Getting Started

### Prerequisites
* **Python** 3.10 or higher
* **NodeJS** 18 or higher (using **pnpm** package manager)
* **PostgreSQL** Database instance (e.g. Supabase, local PostgreSQL server)

---

### Backend Setup

1. **Navigate to backend and create a virtual environment:**
   ```bash
   cd backend
   python -m venv venv
   # On Windows:
   .\venv\Scripts\activate
   # On Unix/macOS:
   source venv/bin/activate
   ```

2. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the `backend/` directory:
   ```env
   DATABASE_URL=postgresql://your_user:your_password@your_host:5432/your_db?sslmode=require
   SECRET_KEY=your_jwt_secret_key
   ALGORITHM=HS256
   ACCESS_TOKEN_EXPIRE_MINUTES=10080
   GOOGLE_CLIENT_ID=your_optional_google_client_id
   ```

4. **Run Migrations & Seed Data:**
   ```bash
   alembic upgrade head
   python -m app.services.seed
   ```

5. **Start Dev Server:**
   ```bash
   fastapi dev app/main.py
   # Or
   uvicorn app.main:app --reload
   ```
   The backend will run at `http://localhost:8000`. Open Swagger docs at `http://localhost:8000/docs`.

---

### Frontend Setup

1. **Navigate to the frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install node dependencies:**
   ```bash
   pnpm install
   ```

3. **Configure Environment Variables:**
   Create a `.env.local` file in the `frontend/` directory:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:8000
   NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_google_client_id
   ```

4. **Start the Next.js dev server:**
   ```bash
   pnpm dev
   ```
   The frontend will run at `http://localhost:3000`.

---

## 🔌 API Reference

### Authentication
* `POST /auth/register` - Create a new user account.
* `POST /auth/login` - Authenticate user and store secure HttpOnly JWT session cookie.
* `POST /auth/logout` - Clear user auth cookie.
* `POST /auth/google` - Sign-in/Sign-up seamlessly with a Google OAuth credential.

### Recommendations
* `POST /recommend/` - Log mood/intensity and receive customized activity recommendations (Top pick and alternative options).
* `PATCH /recommend/session/{session_id}/activity/{activity_id}` - Track click (opened) or completion (completed) interactions.
* `PATCH /recommend/session/{session_id}/post-mood` - Log a post-recommender rating to measure effectiveness.

### Users
* `GET /users/me` - Retrieve current logged-in profile dashboard.

---

## ⚡ Database Migrations & Seeding

* **Generate new migration if database models change:**
  ```bash
  alembic revision --autogenerate -m "describe changes here"
  ```
* **Apply pending migrations:**
  ```bash
  alembic upgrade head
  ```
* **Seed activities table database:**
  If you have a fresh database, run the seed module to populate reference categories:
  ```bash
  python -m app.services.seed
  ```