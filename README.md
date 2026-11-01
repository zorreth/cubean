# Cubean

**Cubean** is a speedcubing timer, progress tracker, and social network for speedcubers.

Features include:

- A speedcubing timer with automatic scramble generation and solve recording
- Progress charts and analytics to track solve times
- Social features for sharing results and favorite puzzles

## Requirements

- [Bun](https://bun.com) 1.4.2 or later
- PostgreSQL

## Configure the environment

Clone the repository and create your local environment file:

```bash
git clone https://github.com/zorreth/cubean
cd cubean
cp .env.example .env
```

Set `DATABASE_URL` to the connection URL for your PostgreSQL database. Set `BETTER_AUTH_SECRET` to a secure, randomly generated secret and `BETTER_AUTH_URL` to the URL where Cubean will run (use `http://localhost:3000` for local development).

Discord, Google, and/or other sign-in credentials are optional. Add the corresponding client ID and secret to `.env` if you want to enable either provider.

## Run in development

Install dependencies, apply the database migrations, and start the development server:

```bash
bun install
bunx drizzle-kit migrate
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Run in production

Configure `.env` for your production database and public app URL. Install dependencies, apply the migrations, build the app, and start the server:

```bash
bun install
bunx drizzle-kit migrate
bun run build
bun run start
```

## Technology stack

- **Next.js** for the full-stack application
- **Drizzle ORM** for database access and migrations
- **shadcn/ui** for UI components
- **Better Auth** for authentication
- **cubing.js** for scramble generation and preview
