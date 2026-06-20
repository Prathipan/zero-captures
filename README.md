# Zero Captures

A Remix-powered photography portfolio site with a dark, animated design.

## Features

- Landing, gallery, about, and contact pages
- PostgreSQL-backed photo gallery and contact submissions
- Tailwind CSS animations, scroll reveal effects, and mobile navigation
- Production-ready environment variables and seed data

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a PostgreSQL database and set `DATABASE_URL` in `.env`.
3. Run migrations or use the SQL files:
   ```bash
   node ./scripts/migrate.js
   ```
4. Start the app:
   ```bash
   npm run dev
   ```
