# SmartCity testing checklist

## Local smoke test
1. Start MongoDB and confirm `backend/.env` has a valid `MONGO_URI` and a non-empty `JWT_SECRET`.
2. Run `cd backend && npm install && npm run seed && npm run dev`.
3. Run `cd frontend && npm install && npm run dev`.
4. Open `http://localhost:5173` and sign in with the demo admin credentials in README.

## Authentication and authorization
- [ ] Incorrect password returns an error.
- [ ] Citizen can register and sign in.
- [ ] Citizen cannot access admin-only department creation or complaint deletion.
- [ ] Officer can update complaint status.
- [ ] Admin can update status and delete complaints.
- [ ] Expired/invalid token is rejected by protected APIs.

## Complaint workflows
- [ ] Citizen creates a report with title, description, category and location.
- [ ] Citizen sees their own reports.
- [ ] Search and status filter return matching reports.
- [ ] Officer/admin updates status and the dashboard counts refresh after reload.
- [ ] Admin deletes a report.

## Deployment verification
- [ ] `GET /api/health` returns `{ "status": "ok" }`.
- [ ] Frontend `VITE_API_URL` points to the deployed API `/api` base.
- [ ] Backend `CLIENT_URL` matches the deployed frontend origin.
- [ ] MongoDB Atlas network access allows the deployed backend.
- [ ] Demo accounts/passwords are changed or removed before public use.

Automated unit/integration tests are not bundled in this starter; this checklist is a manual acceptance test plan.
