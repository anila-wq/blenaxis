# Blenaxis

Blenaxis is a construction SaaS platform organized into domain modules under `Main/Modules/`.

## Development

This repository uses a pnpm workspace with a Next.js web app in `apps/web`.

### Prerequisites

- Node.js 22+
- pnpm 10+

### Setup

```bash
bash scripts/cloud-agent-install.sh
```

### Commands

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the development server on port 3000 |
| `pnpm build` | Build the web app for production |
| `pnpm lint` | Run ESLint |
| `pnpm db:push` | Apply the Prisma schema to the local SQLite database |

### Project structure

- `Main/Modules/` — domain module placeholders for the platform
- `apps/web/` — Next.js dashboard and API for local development
- `scripts/cloud-agent-install.sh` — idempotent Cloud Agent install script
