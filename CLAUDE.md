@AGENTS.md

# Beach Menu

QR code ordering for a hotel beach. Guests order drinks from their phone. Staff manage the menu and orders from a dashboard and print orders.

## Working with me
- Reply in Egyptian Arabic. Keep code, file names and commit messages in English.
- I am a frontend developer and new to backend. Explain backend decisions simply.
- Work one step at a time. Do not start the next step until I ask.
- Ask before adding any package. Free plans only.

## Stack
- Next.js 16 App Router, TypeScript 5, Tailwind CSS 4
- Supabase for database, storage, staff login and realtime
- Redux Toolkit, axios, react-hook-form with zod, next-intl, Headless UI, framer-motion

## Rules
- The browser calls our own Next.js route handlers in `src/app/api`. Only the server writes to the database.
- Never trust prices or totals sent by the browser. Read prices from the database and calculate the total on the server.
- Validate every request body with zod.
- Secret keys never get the `NEXT_PUBLIC_` prefix, and files that use them import `server-only`.
- The guest side is designed for phones first and must work in both RTL and LTR.
- Run `npm run check` before saying a task is done.
