# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Artifacts

- **VidoSwift AI** (`artifacts/vidoswift-ai`): React + Vite static marketing/conversion site for a legitimate premium SaaS access intelligence hub. Uses a high-end Apple-style dark dashboard, 17-service catalog, service eligibility scan, branded verification CTA link, seven-language selector, visible SEO keyword/trend dashboard, JSON-LD, `robots.txt`, and `sitemap.xml`.
- **API Server** (`artifacts/api-server`): Shared Express API service.
- **Canvas** (`artifacts/mockup-sandbox`): Design/mockup preview workspace.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React + Vite + Tailwind CSS
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle for API), Vite for web artifacts

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally
- `pnpm --filter @workspace/vidoswift-ai run dev` — run the VidoSwift AI web app locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
