# SEAINT Sales OS

SEAINT Sales OS combines the strongest concepts from the original SaleOS dashboard and SEAINT Engine API into one multi-tenant, non-AI sales platform.

## What is implemented

- Supabase email/password authentication and company onboarding
- Multi-company workspaces with owner, admin, manager, and rep roles
- Apify-powered company searches with asynchronous delivery webhooks
- Atomic monthly lead-credit reservation and settlement
- Deterministic lead scoring with visible score reasons
- Company, contact, lead, campaign, task, activity, pipeline, and opportunity data models
- Row-level security on every tenant-owned table
- Dashboard, lead inventory, lead campaigns, pipeline, tasks, reports, team, billing, and settings pages
- High-density visual revenue command center with live 7/30-day charts and dimensional pipeline visualization
- Dedicated call log with talk time, outcomes, lead links, and rep accountability
- IDS command board for identifying, discussing, solving, and closing operational issues
- Configurable non-AI automation rules, including automatic new-lead follow-up tasks
- CSV lead export that excludes do-not-contact records
- Stripe Checkout subscriptions and signature-verified, idempotent webhooks
- No OpenAI dependency and no AI-generated scoring

## Local setup

1. Create a Supabase project.
2. Run the SQL files in `supabase/migrations` in filename order.
3. Copy `.env.example` to `.env.local` and fill in the values.
4. Configure your Apify Actor ID. The request body supports the common Google Maps scraper fields used by the original engine; adjust it if your chosen Actor uses a different input schema.
5. Create three recurring Stripe prices and add their IDs to the environment file.
6. Add a Stripe webhook for `customer.subscription.created`, `customer.subscription.updated`, and `customer.subscription.deleted` pointing to `/api/billing/webhook`.
7. Run `npm install` and `npm run dev`.

## Production checklist

- Set `NEXT_PUBLIC_APP_URL` to the final HTTPS domain so Apify can deliver results.
- Generate a long random `APIFY_WEBHOOK_SECRET`.
- Keep `SUPABASE_SERVICE_ROLE_KEY`, `APIFY_TOKEN`, and Stripe secrets server-only.
- Confirm the selected Apify Actor's input schema and per-result economics before selling plans.
- Configure Supabase Auth redirect URLs and email templates.
- Add a recurring cleanup job to fail stale campaigns and release abandoned reservations.
- Add Terms, Privacy, Acceptable Use, data-source disclosure, suppression requests, and jurisdiction-specific outreach compliance before launch.

## Verification

```bash
npm run typecheck
npm run build
```
# Booking OS Office architecture

Booking OS remains the entry product. Office modules share the existing organization, authentication, Stripe webhook, entitlement, and audit boundaries.

## Safe setup

1. Review and test `supabase/migrations/202607200002_office_platform.sql` against a local or disposable Supabase project. It is additive and is not applied automatically.
2. Configure Supabase browser/server credentials for authenticated tenant actions.
3. Configure catalog products and Stripe Price IDs in the database before enabling module checkout. Products without a configured price intentionally fall back to the centralized Calendly consultation URL.
4. Add `OPENAI_API_KEY` only on the server to enable model-backed agent jobs. Without it, agent sandboxes use deterministic draft-only behavior.
5. Connect Gmail or Outlook OAuth for inbox actions, Google or Microsoft OAuth for calendar actions, and a supported telephony provider for phone reception. The application does not claim these actions succeeded while disconnected.

## Control boundaries

- Every operational record carries an organization ID and uses organization-scoped RLS.
- Owners, administrators, and managers can manage normal work; destructive operations are restricted further.
- Sending estimates, changing pricing, purchases, record deletion, and sensitive messages require explicit approval unless an owner creates a deliberate allowed policy.
- Agent input is bounded and screened as untrusted content. Runs use tenant-scoped idempotency keys, exponential retry delays, dead-letter status, and audit records.
- Stripe entitlements are provisioned only from verified, idempotent webhooks. Redirect pages never provision access.
