# Cubean

**Cubean** is a speedcubing timer, progress tracker, and the social network for speedcubers.

It has:

1. **The full-featured speedcubing timer**, with an automatic scramble generation and result saves
2. **The progress charts & analytics**, showing solve speed progress over time
3. **The social network**, where everybody can share their results, the favorite puzzles, and more

## Run On Your Server

Launch Cubean on your own server using the next steps:

This project uses [Bun](https://bun.com) as a package manager and environment, so you probably want to install it if you haven't done it yet.

1. Clone the repository:
   ```bash
   $ git clone https://github.com/zorreth/cubean
   $ cd cubean
   ```
2. Prepare the environment variables:
   ```bash
   $ cp .env.example .env
   ```
   and configure the `.env` file
3. Install dependencies, build and run:
   ```bash
   $ bun install
   $ bun run build
   $ bun run start
   ```

## Stack

Cubean is build using these technologies:

1. **Next.js** as the full-stack framework
2. **Drizzle ORM** for the database management
3. **shadcn-ui** for the UI components
4. **Better Auth** for the user authentication

## Run For Development

1. Clone the repository:
   ```bash
   $ git clone https://github.com/zorreth/cubean
   $ cd cubean
   ```
2. Prepare the environment variables:
   ```bash
   $ cp .env.example .env
   ```
   and configure the `.env` file
3. Install dependencies and run the development server:
   ```bash
   $ bun install
   $ bun run dev
   ```
