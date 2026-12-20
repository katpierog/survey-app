# ADR-0001: Database provider

- Status: accepted
- Date: 2026-12-20

## Context

The survey app needs a relational database: surveys, pages, questions,
options, responses and answers are related to each other through foreign keys.

The app will have a public live demo on Vercel, so the database has to be
hosted online and free. The demo must keep working after long periods without
visitors (a requirement I added while comparing the options, see Supabase below), because someone may open it weeks after I publish it.

I am a frontend developer and I have not designed a database before. I want to
deepen my SQL knowledge and gain experience with PostgreSQL.

I compared the options based on the providers' documentation and pricing pages,
not on my own testing. The plan limits below are as of December 2026.

## Options considered

1. **Neon (serverless Postgres)**
   - Plain Postgres, so what I learn about SQL transfers to other databases.
   - Free plan: 1 GB of storage per project.
   - When nobody uses the database for 5 minutes it goes to sleep and wakes up
     automatically on the next request, so the first request after a break is
     slower, but the app keeps working.
   - It can create a separate copy of the database (a branch), which I may use
     later to give preview deployments their own data.
2. **Supabase (Postgres plus auth, storage and realtime)**
   - Plain Postgres plus a full backend platform.
   - Free plan: 500 MB database, 2 active projects, no branching and no
     automatic backups.
   - While comparing the options I learned that free projects are paused after
     one week of inactivity. According to the articles I read, the app then
     stays down until the project is restored manually from the dashboard.
     This is a major downside for a demo, so I added "the demo must keep
     working after a long break" to my requirements.
   - Built-in auth would replace Auth.js, which I want to learn.
3. **Local Postgres in Docker**
   - No limits and works offline, good for development.
   - It cannot serve a public demo, so it could only complement a hosted
     option.
4. **Self-hosted Postgres on a VPS**
   - Ruled out: I would have to set up and maintain the server myself, which
     is outside what I want to learn in this project.

## Decision

I chose **Neon** for the demo database, because it is plain Postgres, free,
works with Vercel and keeps working after a long break without visitors. I may
add local Postgres in Docker later if I want to work offline.

## Consequences

- The first request after a period of inactivity is slower, because the
  database has to wake up. I plan to describe this in the README.
- On the free plan, writes fail once the database reaches 1 GB. I plan to limit
  how much data the demo can save and to reset the data periodically (not built
  yet).
- Because it is plain Postgres, moving to another provider later means changing
  the connection string and the database driver, not the schema or the queries.
- Preview deployments currently share the production database. I plan to use a
  separate Neon branch for previews later.
