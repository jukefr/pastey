# pastey

Backend API for a code and text paste service built with NestJS, Prisma, and PostgreSQL. Pairs with the [pastey-front](https://github.com/jukefr/pastey-front) Next.js frontend.

![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=flat-square&logo=nestjs&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=flat-square&logo=prisma&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
[![License](https://img.shields.io/badge/license-AGPL--3.0-blue?style=flat-square)](https://github.com/jukefr/pastey/blob/main/LICENSE)
[![Ko-fi](https://img.shields.io/badge/Ko--fi-Support-FF5E5B?style=flat-square&logo=ko-fi&logoColor=white)](https://ko-fi.com/cmoswipe)

## What it does

- User signup and JWT authentication (`src/auth/`, `src/user/`).
- Create, read, update, and delete pastes with title, optional description, syntax language, and content (`src/paste/`).
- PostgreSQL persistence managed through Prisma migrations (`prisma/schema.prisma`).

## API routes

- `POST /auth/signup`, `POST /auth/signin`
- `GET /users/me` (JWT required)
- `GET /pastes/:id`
- `POST /pastes`, `PATCH /pastes/:id`, `DELETE /pastes/:id` (JWT required)

See `test/app.e2e-spec.ts` for full request and response payloads.

## Run locally

Requires Node.js and Docker (for PostgreSQL).

```bash
git clone https://github.com/jukefr/pastey.git
cd pastey
npm install
npm run db:dev:create
npm run start:dev
```

## Tests

```bash
npm run db:test:create
npm run test:e2e
```

## License

AGPL-3.0-or-later. See [LICENSE](./LICENSE).
