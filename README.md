# Time 2 Drive

Time 2 Drive is a full-stack luxury dealership platform with a cinematic React frontend and a modular Flask backend. It includes authentication, inventory discovery, vehicle detail pages, reservations, inquiries, favorites, client dashboards, and an admin suite for managing the platform.

## Stack

- Frontend: Vite, React, React Router, Framer Motion, Swiper, Lucide
- Backend: Flask, SQLAlchemy, Flask-Migrate, Flask-JWT-Extended, Flask-Bcrypt, MySQL-ready via `PyMySQL`
- Database: MySQL through `DATABASE_URL` with SQLite fallback for quick local boot

## Project Structure

```text
Time 2 Drive/
├── frontend/
│   ├── src/components
│   ├── src/context
│   ├── src/layouts
│   ├── src/pages
│   ├── src/router
│   └── src/services
├── backend/
│   ├── app/config
│   ├── app/models
│   ├── app/routes
│   ├── app/services
│   ├── app/utils
│   ├── migrations
│   ├── run.py
│   └── seed.py
└── README.md
```

## Backend Setup

1. Create a virtual environment and install dependencies:

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

2. Copy environment variables and update values:

```bash
cp .env.example .env
```

Recommended MySQL example:

```env
DATABASE_URL=mysql+pymysql://root:password@localhost:3306/time2drive
```

3. Apply the committed migration:

```bash
flask db upgrade
```

For future schema changes:

```bash
flask db migrate -m "Describe change"
flask db upgrade
```

4. Seed demo data:

```bash
python seed.py
```

5. Start the backend:

```bash
python run.py
```

The API runs on `http://localhost:5000`.

## Frontend Setup

1. Install dependencies:

```bash
cd frontend
npm install
```

2. Copy environment variables:

```bash
cp .env.example .env
```

3. Start the frontend:

```bash
npm run dev
```

The frontend runs on `http://localhost:5173`.

## Demo Accounts

- Admin: `admin@time2drive.com` / `Admin123!`
- User: `ariana@example.com` / `User123!`

These accounts are created by `python seed.py`.

## Core Features

- JWT authentication with registration, login, profile updates, forgot/reset password demo flow
- Vehicle inventory with search, filtering, sorting, pagination, featured listings, detail pages, and compare shortlist UI
- Reservation and test-drive booking with status tracking
- Contact and financing inquiries plus newsletter subscriptions
- Wishlist/favorites stored in the database
- User dashboard for profile, reservations, and favorites
- Admin dashboard with stats, vehicle creation/deletion, reservation management, user visibility, and inquiry status updates

## Main API Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `PUT /api/auth/me`
- `POST /api/auth/forgot-password`
- `POST /api/auth/reset-password`
- `GET /api/vehicles`
- `GET /api/vehicles/featured`
- `GET /api/vehicles/compare?ids=1,2,3`
- `GET /api/vehicles/<slug>`
- `GET /api/vehicles/favorites`
- `POST /api/vehicles/<vehicle_id>/favorite`
- `POST /api/vehicles/<vehicle_id>/reviews`
- `POST /api/reservations`
- `GET /api/reservations/mine`
- `GET /api/reservations`
- `PUT /api/reservations/<reservation_id>`
- `POST /api/inquiries`
- `POST /api/inquiries/newsletter`
- `GET /api/inquiries`
- `PUT /api/inquiries/<inquiry_id>`
- `GET /api/dashboard/user`
- `GET /api/dashboard/admin`
- `GET /api/admin/users`
- `GET /api/admin/vehicles`
- `POST /api/admin/vehicles`
- `PUT /api/admin/vehicles/<vehicle_id>`
- `DELETE /api/admin/vehicles/<vehicle_id>`

## Notes

- The backend is configured for MySQL in production-style usage but falls back to SQLite if `DATABASE_URL` is not provided.
- `seed.py` recreates the schema and inserts demo luxury vehicles, reviews, favorites, reservations, and inquiries.
- The frontend uses remote vehicle imagery from Unsplash for demo presentation.
