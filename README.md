# Multi-Country Real Estate & Content Platform

Production-grade multi-tenant **Next.js (App Router) + NestJS + PostgreSQL (Prisma)** platform engineered for regional brand storefronts, multilingual publishing (`EN`, `FR`, `PT`, `AR` with RTL), validated enquiries, WCAG 2.2 AA accessibility, technical SEO site migration, and AWS Cape Town (`af-south-1`) infrastructure-as-code.

## Key Engineering Highlights
- **Multi-Tenant Storefronts & White-Label Routing:** Independent branding, regional listings, and isolated tenant contexts (`/tenant/demo`, `/tenant/luxe`, `/tenant/verde`).
- **4-Language & Arabic RTL Support:** Instant switching across English, French, Portuguese, and Arabic (`dir="rtl"`) with `hreflang` alternates.
- **Secure Enquiry Register & RBAC:** Client + DTO validation, MIME/size attachment checking, 10-minute duplicate suppression (`409 Conflict`), PostgreSQL `AuditLog` tracking, and authenticated CSV export.
- **Technical SEO & Analytics:** Dynamic `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `JSON-LD` schema, 301 WordPress redirect rules, and GA4/GTM Consent Mode v2 (`window.dataLayer`).
- **QA & Accessibility:** Automated Playwright + `@axe-core/playwright` WCAG 2.2 AA test suite ([`apps/web/tests/e2e.spec.ts`](./apps/web/tests/e2e.spec.ts)) and [`docs/qa/test-plan-and-bug-reports.md`](./docs/qa/test-plan-and-bug-reports.md).
- **WordPress Migration Tooling:** [`scripts/migrate-wordpress-export.ts`](./scripts/migrate-wordpress-export.ts) and [`docs/seo/site-migration-audit.md`](./docs/seo/site-migration-audit.md).
- **AWS Cape Town (`af-south-1`) IaC & Review:** Terraform blueprint in [`infra/aws/`](./infra/aws/) and risk-ranked review in [`docs/aws-architecture-review.md`](./docs/aws-architecture-review.md).

## Quick Start (Local)
1. Copy `.env.example` to `apps/api/.env` and `apps/web/.env`.
2. Install and push schema:
   ```bash
   npm install
   npm run prisma:generate --workspace=apps/api
   npx prisma db push --schema=apps/api/prisma/schema.prisma
   npm run prisma:seed --workspace=apps/api
   ```
3. Run API (`:4000`) & Web (`:3000`):
   ```bash
   npm run dev --workspace=apps/api
   npm run dev --workspace=apps/web
   ```
4. Demo Admin Credentials (for Live PostgreSQL Enquiry Register): `admin@apexrealty.com` / `Password123!`
