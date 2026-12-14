# Nexora

Full-stack electronics e-commerce storefront and admin dashboard.

Built with Next.js 16, React, TypeScript, Tailwind CSS, Prisma, PostgreSQL, NextAuth, and Redux.

This is a demonstration project and is not associated with a real business.

![Nexora storefront](./dashboard.png)

---

## Monorepo

This repository is a **Turborepo** workspace managed with `pnpm`. The Next.js store lives in `apps/store`. Shared tooling lives in `packages/*`.

---

## Original MongoDB version

`main` uses **Turborepo + PostgreSQL**.

The earlier single-package MongoDB codebase is kept on the `legacy/mongo-monolith` branch for historical reference and is not receiving updates:

```shell
git checkout legacy/mongo-monolith
```

---

## Admin dashboard

### Authentication

- Credential authentication for the dashboard using NextAuth.

### Category management

- Combine categories, plus add, update, and delete categories and subcategories.
- Dedicated specifications for every category.

### Brands and products

- Add and delete products with category-specific specifications.
- Add, update, and delete brands.

### Traffic report

- Reports on user page visits.

---

## Storefront

### UI

- Responsive layout, CSS animations, and custom skeleton loading.
- Custom UI components (no component library): price range slider, checkbox, dropdown, popups, and buttons.
- Homepage slider built from scratch with mouse drag and touch support.
- Shopping cart managed with Redux.
- Product gallery and categories loaded from the database.

### Filter and sort

- Filter products by price, brand, and availability.
- Sort the product list by name or price.

### Backend

- PostgreSQL via Prisma ORM, with committed migrations in `apps/store/prisma/migrations/`.
- Server-side form validation with Zod.

---

## Getting started

### Clone

```shell
git clone <repository-url>
```

### Install

From the repository root:

```shell
pnpm install
```

### Environment

Create `apps/store/.env` with:

```shell
DATABASE_URL=        # PostgreSQL connection string, e.g. postgresql://user:pass@host:5432/nexora
NEXTAUTH_SECRET=
CLOUDINARY_URL=      # Hosting address for product images
```

### Prisma

Apply the committed Postgres migrations:

```shell
pnpm --filter nexora-store exec prisma migrate deploy
```

For local development against a fresh database:

```shell
pnpm --filter nexora-store exec prisma migrate dev
```

### Start

From the repo root (runs through Turborepo):

```shell
pnpm dev
```
