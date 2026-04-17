# Workspace

## Overview

pnpm workspace monorepo using TypeScript. The VidoSwift AI artifact has been simplified into a flat, CDN-only static site for GitHub export.

## Artifacts

- **VidoSwift AI** (`artifacts/vidoswift-ai`): Flat static site using only `index.html`, `robots.txt`, `sitemap.xml`, and a minimal `package.json` for local preview. It uses CDN-hosted Tailwind, Lucide icons, and Google Fonts, with no local images and no React/Vite source files.
- **API Server** (`artifacts/api-server`): Shared Express API service retained from the workspace template.
- **Canvas** (`artifacts/mockup-sandbox`): Design/mockup preview workspace retained from the workspace template.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **VidoSwift frontend**: Flat static HTML with CDN Tailwind, CDN Lucide icons, and CDN Google Fonts
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)

## Key Commands

- `pnpm --filter @workspace/vidoswift-ai run dev` — preview the static VidoSwift AI site locally with Python's static file server
- `pnpm --filter @workspace/vidoswift-ai run build` — no-op build for static export
- `pnpm --filter @workspace/api-server run dev` — run API server locally

## GitHub Export Notes

For a simple GitHub Pages export, upload the contents of `artifacts/vidoswift-ai` and set the Pages source to that folder/root. The required static files are `index.html`, `robots.txt`, and `sitemap.xml`.
