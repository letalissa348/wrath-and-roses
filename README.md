# Wrath & Rose

Wrath & Rose is a premium dark-romance reading platform and bookstore: readers can browse and
read novels online, track reading progress across sessions, customize the reading experience
(font size, font style, line spacing), build a personal library of favorites, and buy digital or
printed editions of the "Wrath & Rose" saga and its collector bundles. Publishing houses can
submit and review manuscripts, and admins get a dashboard with sales, orders, and moderation
tools.

The interface follows a "dark romance" aesthetic — black, crimson, and gold, inspired by red
roses and vintage pistols — with a cinematic animated home screen, and supports both dark and
light modes plus ten languages (including right-to-left Arabic).

This project targets the web (desktop and mobile browsers) as a responsive, installable
experience rather than compiled native Android/iOS binaries, since the deployment platform
builds and hosts web applications.

## Tech stack

- [TanStack Start](https://tanstack.com/start) (React 19 + TanStack Router) for the app and
  server functions
- Tailwind CSS v4 for styling, with a custom crimson/gold/black design system
- [Netlify Database](https://docs.netlify.com/database) (managed Postgres) via Drizzle ORM for
  books, chapters, reviews, orders, and manuscript submissions
- [Netlify Identity](https://docs.netlify.com/visitor-access/identity) for email + Google login
- Multi-currency (DZD / EUR / USD) pricing and a mocked payment-method selector (Carte Edahabia,
  Visa, Mastercard, PayPal)

## Running locally

```bash
npm install
netlify dev
```

`netlify dev` runs the app with local emulation of Netlify Database, Identity, and Functions,
on `http://localhost:8888`. The database schema is provisioned automatically from the migrations
in `netlify/database/migrations/` on first connection.

To change the database schema, edit `db/schema.ts` and run:

```bash
npx drizzle-kit generate
```

## Project layout

See [AGENTS.md](./AGENTS.md) for a full description of the directory structure and conventions.
