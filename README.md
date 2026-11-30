# Doc Whisperer

What do you understand from those docs?

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/943c7ed7-2e96-4390-bbd5-b0b7623956b5).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
cp .env.example .env
npm i
```

Create a PostgreSQL database with Neon, then put its pooled connection string in `DATABASE_URL` in `.env`. Set `ADMIN_PASSWORD` to a private random password with at least 32 characters (for example, generate one with `openssl rand -base64 32`), and `ADMIN_SESSION_SECRET` to a random secret of at least 32 characters (for example, `openssl rand -base64 48`). Neither admin value is exposed to the browser.

Initialize the database schema and start the app:

```sh
npm run db:push
npm run dev
```

Open `/admin` to sign in and view submissions. The admin session is held in an HTTP-only, signed cookie and expires after 12 hours.

## Vercel deployment

Add these variables to the Vercel **Production** environment (and Preview if needed), then redeploy:

- `DATABASE_URL` — the Neon pooled PostgreSQL connection string
- `ADMIN_PASSWORD` — your private random admin password (at least 32 characters)
- `ADMIN_SESSION_SECRET` — a random secret of at least 32 characters

Run `npm run db:push` with `DATABASE_URL` set to the Neon database before accepting registrations. Database credentials and admin secrets must remain server-side; do not use `VITE_` prefixes for them.
# TechUnfiltered
