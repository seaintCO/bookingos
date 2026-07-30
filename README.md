# SEAINT Booking

SEAINT Booking is one Next.js application that sells, prepares, publishes, and operates multi-tenant websites and booking systems. It preserves the existing Booking OS, Office, iALMA, marketplace, authentication, Stripe webhook, and Supabase conventions while adding the production website platform.

## Offers

| Plan | Setup | Monthly | Purpose |
| --- | ---: | ---: | --- |
| Ready Website | $99 | $20 | A professionally prepared template website, hosting, SSL, maintenance, bilingual content, and one small correction per billing period |
| Booking Platform | $999 | $99 | Multi-page website, booking engine, services, availability, customer records, operations dashboard, analytics, and two small corrections per billing period |
| Enterprise | Custom | Custom | Custom software, portals, AI, payments, integrations, automations, and multi-location operations |

Domains are customer-owned and renewed separately. SEAINT connects them without requesting registrar passwords.

## Architecture

- Next.js App Router, TypeScript, React, Tailwind v4, and the existing Booking OS design layer
- Supabase authentication, Postgres, Storage, and organization-scoped row-level security
- Stripe Checkout with setup and recurring Price IDs
- Signature-verified, idempotent Stripe webhooks; redirects never grant access
- Five original SEAINT industry photo collections across fifteen responsive visual directions
- Customer-selectable SEAINT hero photography or a private custom hero upload
- Real logo, hero, and project-file intake into private Supabase Storage
- Deterministic standalone HTML generation through `/api/platform/site-code`
- One Vercel project with wildcard subdomain and custom-hostname resolution in `proxy.ts`
- Data-driven tenant rendering through `TemplateRenderer`
- English and Spanish state persisted by the existing locale provider
- Existing Office, iALMA, agents, estimates, takeoff, branding, and marketplace modules preserved

## Template collection

The engine includes 15 distinct, data-driven directions:

- Contractor: Bold, Modern, Luxury
- Beauty: Feminine, Minimal, Editorial
- Restaurant: Dark, Colorful, Upscale
- Professional: Corporate, Clean, Premium
- Portfolio: Creative, Luxury, Simple

Templates are records in `site_templates`; customer content, services, colors, assets, pages, and publishing versions are separate tenant data. A template update therefore does not copy or fork the application.

The three supplied reference builds were translated into native reusable design principles—architectural editorial spacing, luxury property storytelling, and cinematic restaurant presentation. They are not embedded as external HTML, Tailwind CDN, GSAP, Three.js, or third-party runtime dependencies.

## Local setup

```powershell
git clone https://github.com/seaintCO/bookingos.git
Set-Location bookingos
Copy-Item .env.example .env.local
npm install
npm run dev
```

Open the local URL printed by Next.js.

Run verification:

```powershell
npm run typecheck
npm run lint
npm test
npm run build
```

## Supabase

Create a project and apply the SQL files in filename order:

1. `202607200001_initial_booking_os.sql`
2. `202607200002_office_platform.sql`
3. `202607200003_revenue_operations.sql`
4. `202607290001_booking_platform_expansion.sql`

The expansion migration is additive. It adds customer intakes, site versions and sections, domains, support-ticket allowances, booking staff and availability, booking customers and appointments, payment records, enterprise leads, settings, indexes, storage, RLS, 15 template seeds, and an atomic booking function. The `bookings_staff_time_no_overlap` exclusion constraint is the final concurrent double-booking guard.

Do not apply migrations blindly to production. Test them against a disposable or staging Supabase project, inspect the result, back up production, then apply once.

Configure Supabase Auth:

- Site URL: the final platform URL
- Redirect URLs: local URL, production URL, and required authentication callbacks
- Email templates: invitation, password reset, and email confirmation
- Storage CORS and image limits appropriate for production

## Stripe

Create four Stripe Prices:

- Ready Website one-time setup: `$99`
- Ready Website recurring monthly: `$20`
- Booking Platform one-time setup: `$999`
- Booking Platform recurring monthly: `$99`

Set their IDs in:

```text
STRIPE_READY_WEBSITE_SETUP_PRICE_ID
STRIPE_READY_WEBSITE_MONTHLY_PRICE_ID
STRIPE_BOOKING_PLATFORM_SETUP_PRICE_ID
STRIPE_BOOKING_PLATFORM_MONTHLY_PRICE_ID
```

Configure the webhook endpoint:

```text
https://YOUR_PLATFORM/api/stripe/webhook
```

Subscribe it to at least:

- `checkout.session.completed`
- `customer.subscription.updated`
- `customer.subscription.deleted`
- `invoice.paid`
- `invoice.payment_failed`

Copy the signing secret into `STRIPE_WEBHOOK_SECRET`. Test successful setup plus subscription, cancellation, renewal, failed payment, duplicate delivery, and retry delivery in Stripe test mode before enabling live keys.

## Vercel and domains

Set:

```text
NEXT_PUBLIC_APP_URL=https://seaintbooking.com
NEXT_PUBLIC_ROOT_DOMAIN=seaintbooking.com
VERCEL_API_TOKEN=...
VERCEL_PROJECT_ID=...
VERCEL_TEAM_ID=...
```

`VERCEL_API_TOKEN` is server-only and should be scoped to the target project/team. Add the apex/root domain and wildcard `*.seaintbooking.com` to the same Vercel project. Configure wildcard DNS according to Vercel’s current instructions. Never create one Vercel project per customer.

The request flow is:

1. `proxy.ts` classifies the hostname as platform, SEAINT subdomain, or custom domain.
2. Tenant requests rewrite internally to `/site/[hostname]/...`.
3. `loadPublishedTenantSite` resolves only a published site or a verified/active custom domain.
4. `TemplateRenderer` renders the selected template with organization data.
5. Domain requests are stored before optional Vercel API registration; DNS requirements and verification state remain auditable.

## Publishing

Customer intake creates a private record. Payment verification updates the intake. SEAINT creates and reviews the tenant draft, stores an immutable `site_versions` snapshot, approves it, and publishes a selected version. Only `published` sites render publicly. Redirect or success pages never publish or provision access.

Production admin provisioning should remain a deliberate SEAINT action until Supabase Auth invitation email, content review, and selected subdomain have all succeeded.

The public builder now produces a live branded preview before submission. A customer can choose the $99 Ready Website or $999 Booking Platform, select an industry and visual direction, enter business information, customize colors, use the included SEAINT photography or upload a hero image, upload a logo and project gallery, review the generated site, and download standalone HTML source.

Production image uploads are restricted to approved MIME types and 8 MB per asset. Intake assets are stored in the private `intake-assets` bucket. Copy only approved files into public `site-assets` during publishing.

## Support and maintenance

Customers request corrections through `/request-change`; they do not receive a complicated website editor.

- Ready Website: one included small correction per billing period
- Booking Platform: two included small corrections per billing period
- Extra correction, new section, page, template change, and rush work use configurable add-on prices from `app_settings`
- Every request stores status, scope, allowance decision, approval requirement, messages, attachments, and timestamps

## Booking Platform

The booking schema supports service/staff relationships, weekly availability, blocked periods, customer history, intake data, booking status history, reschedule/cancellation tokens, notifications, and organization isolation. Public availability is calculated from rules minus blocked periods and existing bookings. The atomic database function and exclusion constraint reject the second concurrent booking for the same staff interval.

The customer dashboard intentionally manages operations—not website design.

## Required environment variables

Start from `.env.example`. Never prefix server secrets with `NEXT_PUBLIC_`.

Required for production platform data:

- `NEXT_PUBLIC_APP_URL`
- `NEXT_PUBLIC_ROOT_DOMAIN`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

Required for payments:

- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- four new Stripe Price IDs listed above

Required for automated custom-domain registration:

- `VERCEL_API_TOKEN`
- `VERCEL_PROJECT_ID`
- optionally `VERCEL_TEAM_ID`

Optional integrations remain server-only: Resend, OpenAI, email OAuth encryption, calendar OAuth, and telephony.

## Launch checklist

- Apply and inspect migrations in staging
- Configure Auth URLs and email templates
- Create Stripe test products/prices and verify webhook events
- Add root and wildcard domains to the single Vercel project
- Verify `NEXT_PUBLIC_ROOT_DOMAIN`
- Test one SEAINT subdomain and one customer-owned domain
- Create a Ready Website intake, payment, draft, approval, publication, and support request
- Create a Booking Platform intake, services, staff, availability, booking, reschedule, cancellation, and dashboard review
- Confirm EN/ES and mobile layouts
- Replace policy text with attorney-approved terms for the jurisdictions served
- Confirm backups, monitoring, rate limits, email deliverability, and incident ownership

## Security boundaries

- Service-role, Stripe, Vercel, OpenAI, OAuth, and telephony credentials remain server-only
- Tenant records use organization-scoped RLS
- Public forms use schema validation, size limits, honeypots, and server-owned IDs
- Webhook provisioning requires a valid Stripe signature and idempotent event record
- Domain validation never accepts credentials from customers
- Publishing and consequential agent actions require explicit approval
- No setup screen claims an external integration succeeded before the provider confirms it

The repository is deployable code, but live payments, databases, domains, email, calendars, and telephony are not operational until their external credentials and provider-side configuration are completed and tested.
