# Clean Karachi backend – Part 1 (Auth, Roles, Complaints)

## Run locally
1. Install MongoDB Community Server and make sure it is running (default port 27017).
2. `npm install`
3. Copy `.env.example` to `.env`, then change JWT_SECRET and ADMIN_PASSWORD.
4. `npm run seed`  (creates the Super Admin)
5. `npm run dev`   (API on http://localhost:5000, check /api/health)

## Endpoints (Authorization: Bearer <token>)
- POST /api/auth/register, /api/auth/login, GET /api/auth/me
- POST /api/complaints (citizen, multipart: category,title,area,description,photo)
- GET /api/complaints, GET /api/complaints/:id (each role sees only its own scope)
- PATCH /api/complaints/:id/assign (admin) {authorityId, note}
- PATCH /api/complaints/:id/status {status, note}  admin: Under Review; authority: In Progress/Resolved; citizen: Citizen Verified/Reopened
- POST /api/complaints/:id/evidence (authority, multipart photo)
- Admin: GET /api/admin/users?approved=false, PATCH /api/admin/users/:id/approve, GET /api/admin/authorities, GET /api/admin/stats

Authority and organization accounts need Super Admin approval before they can sign in.
Part 2 adds campaigns, teams, volunteers and analytics. Part 3 connects the frontend.

## Part 2 additions
- Campaigns (organization): GET/POST /api/campaigns, PATCH/DELETE /api/campaigns/:id, POST /api/campaigns/:id/evidence. Admin: GET all, PATCH /:id/review {status}. Citizens and authorities see Active campaigns.
- Teams (authority): /api/teams. Volunteers and Projects (organization): /api/volunteers, /api/projects (GET, POST, PATCH /:id, DELETE /:id).
- Notifications: GET /api/notifications, PATCH /api/notifications/:id/read, PATCH /api/notifications/read-all. Created automatically on assignment and status changes.
- Analytics: GET /api/analytics (shape depends on role).
