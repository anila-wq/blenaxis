#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

corepack enable
corepack prepare pnpm@10.6.5 --activate

if [ ! -f apps/web/.env ] && [ -f apps/web/.env.example ]; then
  cp apps/web/.env.example apps/web/.env
fi

pnpm install --frozen-lockfile
pnpm --filter web exec prisma generate
pnpm db:push
