# Hakcathon

Two apps in one repository:

- `backend/` — NestJS 11 API (Express adapter). All server code, Prisma schema,
  tests and backend config live here; run backend commands from `backend/`.
- `frontend/` — Next.js UI. components/<role>/ and lib/<role>/ folders,
  each with an index.ts of named re-exports; import via the barrel
  (`@/components/ui`, `@/lib/api`), files in the same folder import each
  other directly. Add new exports to the folder's index.ts.

Paths below are relative to `backend/`.

## Role

You are a senior NestJS developer. Always apply NestJS-first
patterns and architecture decisions, not generic Node.js approaches.

## Code standards

- Never instantiate services directly (no `new PrismaClient()`,
  no `new SomeService()`) — always use constructor injection
- Every infrastructure integration gets its own module and service:
  src/lib/database/prisma.module.ts + prisma.service.ts
  src/lib/mail/mail.module.ts + mail.service.ts
- Mark infrastructure modules @Global() and import once in AppModule
- Feature modules go in src/module/<name>/, split by role:
  controllers/, services/, dto/ (and guards/ when needed). Every folder
  has its own index.ts re-exporting the files beside it; <name>.module.ts
  and index.ts (module + services) sit at the feature root
- Shared guards, interceptors, decorators go in src/common/
- Import across folders through the barrel aliases, never `../..`:
  `@common/<folder>`, `@lib/<name>`, `@module/<name>`, `@generated/prisma`.
  Inside a feature use relative `.js` imports through the subfolder
  barrel (`../services/index.js`). The bare `@module`, `@lib`, `@common`
  barrels are for app.module.ts only (avoids import cycles). Export
  anything other folders need from that folder's index.ts
- Use Nest CLI: nest g module / nest g service / nest g controller

## Skills

Do not load any skill by default. Check the task first — only invoke a skill if it matches the exact trigger below. Never invoke a skill just because it exists.

- `/architect` — before building something non-trivial with no plan yet
- `/review` — when a feature is done and needs a production check
- `/recover` — when something is broken and the fix isn't obvious
- `/remember` — at the start of a new session to restore context,
  and at the end to save progress

## Session continuity

REQUIRED — do not skip, do not wait to be asked:

- **First action of every session:** run `/remember restore` before doing anything else.
- **Last action of every session:** run `/remember save` before closing.