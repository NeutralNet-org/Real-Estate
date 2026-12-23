# QA Test Plan & Defect Register

## 1. Test Scope & Strategy
This QA suite covers the multi-tenant Next.js + NestJS + PostgreSQL platform across:
- **Functional & Security Forms:** Enquiry validation, attachment MIME/size enforcement, blocked executable extensions, duplicate submission detection (`409 Conflict`), consent enforcement, RBAC admin access, CSV export, and audit logging.
- **Multilingual & RTL Layouts:** English (`en`), French (`fr`), Portuguese (`pt`), and Arabic (`ar` with `dir="rtl"`), verifying no horizontal overflow or clipped labels.
- **Accessibility (WCAG 2.2 AA):** Automated `@axe-core/playwright` scans (`wcag2a`, `wcag2aa`, `wcag22aa`), skip-to-content keyboard navigation, explicit `<label htmlFor>` associations, and `alt` attributes.
- **Network & Mobile Device Simulation:** Throttled 3G/mid-range Android viewport (`375x812`) validation.

## 2. Test Matrix

| ID | Area | Scenario | Expected Result | Automated? |
| :--- | :--- | :--- | :--- | :--- |
| QA-01 | Enquiry Form | Submit empty form or invalid email | Inline validation alert, no network POST | Playwright |
| QA-02 | File Upload | Attach `.exe` or >5 MB file | Client/server rejects with clear error | Playwright + API |
| QA-03 | Duplicate Check | Submit same email twice within 10 mins | Second request returns `409 Conflict` | API / E2E |
| QA-04 | RBAC & Export | Unauthenticated `GET /crm/enquiries` | Returns `401 Unauthorized`; Admin exports CSV | API |
| QA-05 | Arabic RTL | Switch language to `العربية` | `<html dir="rtl" lang="ar">`, no horizontal scroll | Playwright |
| QA-06 | WCAG 2.2 AA | Run axe-core across `/`, `/tenant/demo`, `/contact` | 0 critical or serious accessibility violations | Playwright + axe |
| QA-07 | SEO Migration | Visit `/wp-content/listings` and `/sitemap.xml` | 301 redirect to `/tenant/demo/properties`; 200 XML | Playwright |

---

## 3. Sample Defect Reports (Reproducible Format)

### BUG-01: Shared Hosting Hostname Caused Tenant Resolution 400/404 on Render
- **Severity:** High (Blocker for deployment)
- **Environment:** Next.js `middleware.ts` & NestJS `TenantMiddleware` on `*.onrender.com`
- **Steps to Reproduce:**
  1. Deploy `apps/web` to `https://realestate-web.onrender.com`.
  2. Request `/` or `/crm/enquiries`.
- **Expected Result:** Platform renders root showcase and falls back to `demo` tenant when no custom tenant domain matches.
- **Actual Result:** `middleware.ts` parsed `realestate-web` as `tenantSlug`, and `TenantMiddleware` rejected the request.
- **Fix Applied:** Added `.onrender.com` platform-host detection and `'demo'` fallback in `middleware.ts` and `tenant.middleware.ts`.

### BUG-02: Contact Enquiry Form Simulated Success Locally Without Persisting to PostgreSQL
- **Severity:** High
- **Steps to Reproduce:**
  1. Open `/tenant/demo/contact`, fill form, click Submit.
  2. Query `enquiries` table in PostgreSQL.
- **Expected Result:** Row persisted in `enquiries` and `CREATE_ENQUIRY` logged in `audit_logs`.
- **Actual Result:** Component only toggled local `submitted` state (`// Simulate API dispatch`).
- **Fix Applied:** Connected form to `POST /crm/enquiries` with DTO validation, MIME checks, duplicate protection, and audit logging.
