# AGENTS.md

## ⚠️ Critical: Next.js Version
**This is NOT the Next.js you know.**
Next.js 16.x contains breaking changes in APIs and conventions. Refer to `node_modules/next/dist/docs/` and heed all deprecation notices before implementing features.

## Tech Stack
- **React 19**, **Tailwind CSS v4**.
- **Auth**: `better-auth`.
- **ORM**: Prisma (MySQL) with client generated to `generated/prisma`.
- **State**: `zustand`.

## Commands
- `npm run dev` - Dev server
- `npm run build` - Production build
- `npm run lint` - ESLint check

## Architecture & Conventions
- **App Router**: Located in `src/app`.
- **Data Layer**: `src/services` for business logic, `src/lib` for utilities.
- **Prisma**: Client is generated to `generated/prisma`. Always verify current schema in `prisma/schema.prisma`.

## Core Coding Standards

- All TypeScript types, interfaces, enums, and type aliases must be placed in `src/types`.
- All TypeScript file names must use kebab-case naming (e.g., `course-service.ts`).
- Never execute or suggest the command `npx prisma db push`.
- Use Prisma migrations for database schema changes instead of `db push`.
