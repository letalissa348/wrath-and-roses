# AGENTS.md

Guidance for AI agents (and humans) working on the Wrath & Rose codebase.

## What this is

Wrath & Rose is a web application (built as a responsive, installable web app rather than
native Android/iOS binaries — this platform builds and deploys web apps) combining a dark-romance
eBook reading platform with a bookstore. It is built with TanStack Start on Netlify, using
Netlify Database (Postgres via Drizzle ORM) for persistence and Netlify Identity for auth.

## Tech stack

| Layer | Technology |
|---|---|
| Framework | TanStack Start (React 19, TanStack Router v1) |
| Styling | Tailwind CSS v4 + custom CSS variables in `src/styles.css` |
| Database | Netlify Database (Postgres) via Drizzle ORM (`drizzle-orm@beta`) |
| Auth | Netlify Identity (`@netlify/identity`) |
| Language | TypeScript, strict mode |

## Directory structure

```
db/
  schema.ts          # Drizzle table definitions (source of truth for DB schema)
  index.ts            # Drizzle client
netlify/database/migrations/   # Auto-applied SQL migrations (generate with drizzle-kit)
src/
  server/
    books.functions.ts   # All TanStack server functions (DB reads/writes)
  lib/
    theme.tsx           # Dark/light mode context
    i18n.tsx             # Translation dictionaries + locale/RTL context
    currency.tsx          # DZD/EUR/USD context and price formatting
    cart.ts               # localStorage-backed cart/wishlist helpers
    reader.ts             # localStorage-backed reading prefs/progress/favorites
  components/
    SiteHeader.tsx        # Global nav: language, currency, theme, cart
    BookCard.tsx           # Store grid card
    icons.tsx               # Rose/pistol SVG icon set
  routes/                   # File-based routes (TanStack Router)
    index.tsx                # Cinematic home ("Welcome to Our World")
    store/                    # Bookstore listing + book detail
    cart.tsx, checkout/        # Cart and checkout flow
    read/$slug/$index.tsx       # Chapter reader with font/spacing controls
    library.tsx                  # Continue reading + favorites
    account.tsx                   # Identity login/signup
    publisher.tsx                  # Manuscript submission form
    admin.tsx                       # Sales/orders/manuscript review dashboard
```

## Conventions

- Server-side data access lives only in `src/server/*.functions.ts`, using `createServerFn`
  with `.inputValidator(zodSchema)`. Never query the database directly from route components.
- Client-only, non-critical state (cart contents, wishlist, reading progress, reader font
  preferences) is stored in `localStorage` via the helpers in `src/lib/cart.ts` and
  `src/lib/reader.ts` rather than the database, since it doesn't require server-side durability
  for a guest-first experience. If per-account sync becomes a requirement, promote these to
  DB-backed tables keyed by the authenticated Identity user id.
- Theming uses CSS custom properties (`--bg`, `--accent`, `--gold`, etc.) defined in
  `src/styles.css` and toggled via `[data-theme="light"]`. Add new colors as variables, not
  hard-coded hex values, so both modes stay in sync.
- All user-facing copy that appears in navigation/UI chrome should go through `useI18n().t()`
  with keys added to every locale in `src/lib/i18n.tsx`. Long-form content (book synopses,
  chapter text) is stored per-book in the database and is not machine-translated.
- Any schema change requires a new Drizzle migration: edit `db/schema.ts`, then run
  `npx drizzle-kit generate`. Never hand-edit files in `netlify/database/migrations/` once
  applied.

## Known gaps / next steps

- Payments are recorded as orders in the database but are not wired to a real payment
  processor — `placeOrder` in `books.functions.ts` is where a provider (Edahabia gateway, Stripe,
  PayPal SDK) would be integrated.
- Manuscript file uploads are stubbed (text fields only); wire up Netlify Blobs for file storage
  when upload credentials/requirements are finalized.
- Only English, Arabic, and French have fully idiomatic translations for all UI strings; the
  remaining seven locales have machine-quality translations for the same keys — extend
  `src/lib/i18n.tsx` per locale as native-language content is provided.
- The admin dashboard covers books/orders/manuscripts; user/author/publisher management,
  coupons, and content moderation views are not yet implemented.
