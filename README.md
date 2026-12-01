# Eldoret Run Club

Responsive fullstack community running site using HTML, CSS, JS, Node/Express and MySQL.

## Setup (Windows 11)
1. Install Node.js and MySQL.
2. In MySQL Workbench, run `database.sql`.
3. In this folder, copy `.env.example` to `.env` and edit the DB password.
4. In Terminal / PowerShell run:
   ```
   npm install
   npm start
   ```
5. Open http://localhost:3000

API endpoints:
- `GET /api/events` lists scheduled runs.
- `POST /api/join` registers a club member (`name,email,phone,running_level`).
- `POST /api/events/:id/register` registers for an event (`name,email,phone`).

This starter does not yet include admin authentication, payment, GPS tracking or email notifications. Event registration prompts are a basic demo; replace with a polished modal and validation before production. Add HTTPS, rate limiting, input validation, anti-spam and admin authentication before deployment.
