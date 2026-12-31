# SmartCity – Smart City Management System

Advanced full-stack starter project with a React dashboard, Express API, MongoDB, JWT authentication, role-based access, complaint management, department management, and dashboard analytics.

## Tech stack
- Frontend: React 18, Vite, Tailwind CSS, React Router, Axios, Recharts, Lucide
- Backend: Node.js, Express, Mongoose, JWT, bcryptjs, Helmet, CORS
- Database: MongoDB Atlas or local MongoDB

## Demo users
-  Email:admin@smartcity.local   Password:Admin@12345
-  Email:officer@smartcity.local Password:Officer@12345
-  Email:citizen@smartcity.local Password:Citizen@12345

## Requirements
- Node.js 20+
- npm 10+
- MongoDB local or Atlas connection string

## 1. Setup
```bash
# backend
cd backend
cp .env.example .env
npm install
npm run seed
npm run dev

# in another terminal, from project root
cd frontend
cp .env.example .env
npm install
npm run dev
```
Frontend: http://localhost:5173  
Backend health: http://localhost:5000/api/health

Seed accounts (change these immediately for real deployments):
- Admin: admin@smartcity.local / Admin@12345
- Officer: officer@smartcity.local / Officer@12345
- Citizen: citizen@smartcity.local / Citizen@12345

## 2. Environment
Backend `.env`:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/smartcity
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```
Frontend `.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

## Features
- JWT login and registration
- Roles: admin, officer, citizen
- Protected frontend routes and backend role guards
- Dashboard KPIs and complaint status chart
- Create, search, filter, assign, update and delete complaints (admin can delete)
- Department directory and admin department creation
- Seed script for demo data
- Responsive sidebar and dashboard layout

## API overview
| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/api/health` | Public | API health |
| POST | `/api/auth/register` | Public | Citizen registration |
| POST | `/api/auth/login` | Public | Login |
| GET | `/api/auth/me` | Auth | Current user |
| GET | `/api/dashboard/stats` | Auth | Dashboard metrics |
| GET | `/api/complaints` | Auth | List complaints |
| POST | `/api/complaints` | Citizen/Admin | Create complaint |
| GET | `/api/complaints/:id` | Auth | Complaint details |
| PATCH | `/api/complaints/:id/status` | Admin/Officer | Update status |
| PATCH | `/api/complaints/:id/assign` | Admin | Assign officer |
| DELETE | `/api/complaints/:id` | Admin | Delete complaint |
| GET | `/api/departments` | Auth | List departments |
| POST | `/api/departments` | Admin | Create department |

## Deployment
### Backend (Render)
1. Create a Web Service from this repository.
2. Root directory: `backend`
3. Build command: `npm install`
4. Start command: `npm start`
5. Add `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `CLIENT_URL` environment variables.
6. Set `CLIENT_URL` to your deployed frontend URL.

### Frontend (Vercel)
1. Import repository into Vercel.
2. Root directory: `frontend`
3. Framework: Vite
4. Add `VITE_API_URL=https://YOUR-BACKEND.onrender.com/api`
5. Deploy.

## Security and production notes
- Replace all demo credentials and JWT secret.
- Configure a strict CORS allowlist.
- Add rate limiting, email verification, password reset, audit logging, image storage, and monitoring before public production use.
- This project uses demo seed data; do not use it as a real municipal emergency dispatch system.
