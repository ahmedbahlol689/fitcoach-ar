# FitCoach AR

An Arabic fitness planner built with Next.js, TypeScript, Prisma and PostgreSQL. Work in progress.

Users can plan weekly workouts, log exercises and meals, and track changes in body measurements.

## Local setup

Use Node.js 22 and an empty PostgreSQL development database.

1. Run `npm ci`.
2. Copy `.env.example` to `.env`. Set DATABASE_URL to the development database. Generate AUTH_SECRET locally with `npx auth secret` or another secure generator. Keep it out of version control.
3. Run `npx prisma generate`, then `npx prisma migrate deploy` and `npx prisma db seed`.
4. Run `npm run dev` and open http://localhost:3000.

## Project structure

- app contains pages and API routes.
- lib contains authentication, database access and planning logic.
- prisma contains the database schema, migrations and seed script.

This is a development project. Use fictional data for demos.
