# OptimIQ Project Workspace

This repository holds both the OptimIQ **Public Website** and the **Member Portal** side by side, sharing a single canonical MySQL database schema (`optimiq_consultus`).

## Structure

```text
OptimIQ_Public_Website/
├── db/                    # Canonical shared database schema (single source of truth)
│   └── schema.sql
├── scripts/
│   └── sync-db.mjs        # Mirrors root db/ into both app folders (supports --check)
├── public-website/        # OptimIQ Consultus public Next.js website (standalone-ready)
│   └── db/                # Synced replica of root db/
├── member-portal/         # Reserved for the Member Portal repository code
│   └── db/                # Synced replica of root db/
├── package.json           # Root helper scripts (no dependencies)
└── README.md
```

## Shared Database Workflow

Both applications connect to the same MySQL database (`optimiq_consultus`).

- **Always edit schema files in root `db/`**, not inside `public-website/db/` or `member-portal/db/`.
- Sync changes into both app folders:
  ```bash
  npm run sync:db
  ```
- Verify both replicas match root `db/` byte-for-byte (without modifying files):
  ```bash
  npm run check:db
  ```

> Note: `public-website/src/lib/db.ts` also bootstraps the same tables at runtime via `ensureSchema()`. Keep it aligned whenever you update `db/schema.sql`.

## Public Website Commands

Run from the repository root:

```bash
npm run dev:web
npm run build:web
npm run start:web
npm run lint:web
npm run typecheck:web
```

Or run standard `npm` commands directly inside `public-website/`. See `public-website/README.md` for full website documentation.

## Member Portal

`member-portal/` is intentionally left blank (containing only the synced `db/` replica) until the Member Portal repository is added.
