-- Booking Website commercial package and lightweight contractor invoicing.
-- Additive only: no existing customer records are removed or rewritten.

update public.packages
set
  name = 'Booking Website',
  setup_cents = 49900,
  monthly_cents = 1999
where slug = 'booking-page';

create table if not exists public.payment_settings (
  organization_id uuid primary key references public.organizations on delete cascade,
  provider_label text,
  payment_url text,
  instructions text,
  enabled boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists public.invoices (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations on delete cascade,
  booking_request_id uuid references public.booking_requests on delete set null,
  estimate_id uuid references public.estimates on delete set null,
  invoice_number text not null,
  customer_name text not null,
  customer_email text not null,
  status text not null default 'draft'
    check (status in ('draft','sent','viewed','deposit_requested','paid','overdue','cancelled')),
  subtotal_cents integer not null default 0 check (subtotal_cents >= 0),
  tax_cents integer not null default 0 check (tax_cents >= 0),
  total_cents integer not null default 0 check (total_cents >= 0),
  notes text,
  due_at date,
  payment_url text,
  public_token uuid not null default gen_random_uuid() unique,
  sent_at timestamptz,
  viewed_at timestamptz,
  paid_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (organization_id, invoice_number)
);

create table if not exists public.invoice_items (
  id uuid primary key default gen_random_uuid(),
  invoice_id uuid not null references public.invoices on delete cascade,
  description text not null,
  quantity numeric(12,2) not null default 1 check (quantity > 0),
  unit_price_cents integer not null default 0 check (unit_price_cents >= 0),
  sort_order integer not null default 0
);

create index if not exists invoices_org_created_idx
  on public.invoices (organization_id, created_at desc);
create index if not exists invoices_status_due_idx
  on public.invoices (organization_id, status, due_at);

alter table public.payment_settings enable row level security;
alter table public.invoices enable row level security;
alter table public.invoice_items enable row level security;

create policy payment_settings_org_isolation
  on public.payment_settings for all
  using (public.is_staff() or public.is_org_member(organization_id))
  with check (public.is_staff() or public.is_org_member(organization_id));

create policy invoices_org_isolation
  on public.invoices for all
  using (public.is_staff() or public.is_org_member(organization_id))
  with check (public.is_staff() or public.is_org_member(organization_id));

create policy invoice_items_org_isolation
  on public.invoice_items for all
  using (
    public.is_staff() or exists (
      select 1 from public.invoices i
      where i.id = invoice_id and public.is_org_member(i.organization_id)
    )
  )
  with check (
    public.is_staff() or exists (
      select 1 from public.invoices i
      where i.id = invoice_id and public.is_org_member(i.organization_id)
    )
  );
