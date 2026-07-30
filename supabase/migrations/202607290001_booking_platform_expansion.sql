-- SEAINT Booking multi-tenant production expansion.
-- Additive by design: preserves Booking OS, Office, iALMA, marketplace, and revenue tables.
create extension if not exists btree_gist;

alter table public.site_templates
  add column if not exists category text,
  add column if not exists tone text,
  add column if not exists thumbnail_path text,
  add column if not exists version integer not null default 1;

alter table public.tenant_sites
  add column if not exists plan_key text not null default 'ready-website',
  add column if not exists template_slug text,
  add column if not exists draft_version integer not null default 1,
  add column if not exists published_version integer,
  add column if not exists primary_domain_id uuid,
  add column if not exists preview_token_hash text;

create table if not exists public.customer_intakes (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references public.organizations on delete cascade,
  plan_key text not null check (plan_key in ('ready-website','booking-platform','enterprise')),
  category text not null,
  template_slug text not null,
  business_name text not null,
  contact_email text not null,
  locale text not null default 'en' check (locale in ('en','es')),
  status text not null default 'received' check (status in ('received','payment_pending','paid','building','review','approved','published','cancelled')),
  payload jsonb not null default '{}',
  stripe_checkout_session_id text unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.site_versions (
  id uuid primary key default gen_random_uuid(),
  tenant_site_id uuid not null references public.tenant_sites on delete cascade,
  version integer not null,
  status text not null default 'draft' check (status in ('draft','review','approved','published','superseded')),
  snapshot jsonb not null,
  created_by uuid references public.profiles,
  approved_by uuid references public.profiles,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  unique (tenant_site_id, version)
);

create table if not exists public.site_sections (
  id uuid primary key default gen_random_uuid(),
  tenant_site_id uuid not null references public.tenant_sites on delete cascade,
  page_slug text not null default 'home',
  section_key text not null,
  sort_order integer not null default 0,
  content jsonb not null default '{}',
  visible boolean not null default true,
  updated_at timestamptz not null default now(),
  unique (tenant_site_id, page_slug, section_key)
);

create table if not exists public.domains (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations on delete cascade,
  tenant_site_id uuid not null references public.tenant_sites on delete cascade,
  hostname text not null unique,
  kind text not null default 'custom' check (kind in ('subdomain','custom')),
  status text not null default 'pending' check (status in ('pending','configured','verified','active','failed','removed')),
  primary_domain boolean not null default false,
  vercel_project_domain_id text,
  dns_records jsonb not null default '[]',
  verification jsonb not null default '{}',
  verified_at timestamptz,
  ssl_ready_at timestamptz,
  last_checked_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.tenant_sites
  drop constraint if exists tenant_sites_primary_domain_id_fkey,
  add constraint tenant_sites_primary_domain_id_fkey foreign key (primary_domain_id) references public.domains(id) on delete set null;

create unique index if not exists domains_one_primary_per_site
  on public.domains (tenant_site_id) where primary_domain;
create index if not exists domains_status_idx on public.domains (status, updated_at desc);
create index if not exists customer_intakes_status_idx on public.customer_intakes (status, created_at desc);

create table if not exists public.support_tickets (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations on delete cascade,
  tenant_site_id uuid references public.tenant_sites on delete set null,
  requested_by uuid not null references public.profiles,
  title text not null,
  details text not null,
  category text not null default 'content-correction',
  priority text not null default 'normal' check (priority in ('normal','rush')),
  status text not null default 'open' check (status in ('open','awaiting_approval','approved','in_progress','customer_review','completed','closed')),
  included_correction boolean not null default false,
  payment_required boolean not null default false,
  quoted_cents integer check (quoted_cents is null or quoted_cents >= 0),
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.support_ticket_messages (
  id uuid primary key default gen_random_uuid(),
  ticket_id uuid not null references public.support_tickets on delete cascade,
  author_id uuid references public.profiles,
  body text not null,
  internal boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.support_ticket_attachments (
  id uuid primary key default gen_random_uuid(),
  ticket_id uuid not null references public.support_tickets on delete cascade,
  storage_path text not null,
  mime_type text not null,
  size_bytes bigint not null check (size_bytes between 1 and 10485760),
  created_at timestamptz not null default now()
);

create table if not exists public.correction_allowance_periods (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations on delete cascade,
  period_start date not null,
  period_end date not null,
  included_count integer not null default 1 check (included_count >= 0),
  used_count integer not null default 0 check (used_count >= 0),
  unique (organization_id, period_start)
);

create table if not exists public.booking_staff (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations on delete cascade,
  name text not null,
  email text,
  timezone text not null default 'America/Chicago',
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.booking_service_staff (
  service_id uuid not null references public.services on delete cascade,
  staff_id uuid not null references public.booking_staff on delete cascade,
  primary key (service_id, staff_id)
);

create table if not exists public.booking_availability_rules (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations on delete cascade,
  staff_id uuid references public.booking_staff on delete cascade,
  weekday smallint not null check (weekday between 0 and 6),
  starts_at time not null,
  ends_at time not null,
  timezone text not null default 'America/Chicago',
  active boolean not null default true,
  check (starts_at < ends_at)
);

create table if not exists public.booking_blocked_dates (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations on delete cascade,
  staff_id uuid references public.booking_staff on delete cascade,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  reason text,
  check (starts_at < ends_at)
);

create table if not exists public.booking_customers (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations on delete cascade,
  name text not null,
  email text,
  phone text,
  locale text not null default 'en' check (locale in ('en','es')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index if not exists booking_customers_org_email_unique
  on public.booking_customers (organization_id, lower(email)) where email is not null;

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations on delete cascade,
  tenant_site_id uuid references public.tenant_sites on delete set null,
  service_id uuid not null references public.services,
  staff_id uuid references public.booking_staff,
  customer_id uuid not null references public.booking_customers,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  status text not null default 'pending' check (status in ('pending','confirmed','declined','cancelled','completed','no_show')),
  intake jsonb not null default '{}',
  customer_notes text,
  internal_notes text,
  cancellation_token_hash text,
  reschedule_token_hash text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (starts_at < ends_at)
);

alter table public.bookings drop constraint if exists bookings_staff_time_no_overlap;
alter table public.bookings add constraint bookings_staff_time_no_overlap
  exclude using gist (
    staff_id with =,
    tstzrange(starts_at, ends_at, '[)') with &&
  ) where (staff_id is not null and status in ('pending','confirmed'));

create index if not exists bookings_org_start_idx on public.bookings (organization_id, starts_at);
create index if not exists bookings_customer_idx on public.bookings (customer_id, starts_at desc);

create table if not exists public.booking_status_history (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings on delete cascade,
  from_status text,
  to_status text not null,
  actor_id uuid references public.profiles,
  reason text,
  created_at timestamptz not null default now()
);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references public.organizations on delete set null,
  purchase_id uuid references public.purchases on delete set null,
  provider text not null default 'stripe',
  provider_payment_id text unique,
  event_type text,
  amount_cents integer check (amount_cents is null or amount_cents >= 0),
  currency text,
  status text not null,
  metadata jsonb not null default '{}',
  created_at timestamptz not null default now()
);

create table if not exists public.enterprise_leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  company text not null,
  email text not null,
  phone text,
  scope text,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

create table if not exists public.app_settings (
  key text primary key,
  value jsonb not null,
  is_public boolean not null default false,
  updated_by uuid references public.profiles,
  updated_at timestamptz not null default now()
);

-- All tenant-owned records are isolated by the existing organization membership helper.
do $$
declare table_name text;
begin
  foreach table_name in array array[
    'booking_staff','booking_availability_rules','booking_blocked_dates',
    'booking_customers','bookings'
  ] loop
    execute format('alter table public.%I enable row level security', table_name);
    execute format(
      'create policy %I on public.%I for all using (public.is_staff() or public.is_org_member(organization_id)) with check (public.is_staff() or public.is_org_member(organization_id))',
      table_name || '_org_isolation', table_name
    );
  end loop;
end $$;

alter table public.site_versions enable row level security;
create policy site_versions_read on public.site_versions for select
  using (public.is_staff() or exists (
    select 1 from public.tenant_sites s
    where s.id = tenant_site_id and public.is_org_member(s.organization_id)
  ));
create policy site_versions_staff_manage on public.site_versions for all
  using (public.is_staff()) with check (public.is_staff());

alter table public.site_sections enable row level security;
create policy site_sections_read on public.site_sections for select
  using (public.is_staff() or exists (
    select 1 from public.tenant_sites s
    where s.id = tenant_site_id and public.is_org_member(s.organization_id)
  ));
create policy site_sections_staff_manage on public.site_sections for all
  using (public.is_staff()) with check (public.is_staff());

alter table public.correction_allowance_periods enable row level security;
create policy correction_allowance_read on public.correction_allowance_periods for select
  using (public.is_staff() or public.is_org_member(organization_id));
create policy correction_allowance_staff_manage on public.correction_allowance_periods for all
  using (public.is_staff()) with check (public.is_staff());

alter table public.domains enable row level security;
create policy domains_read on public.domains for select
  using (public.is_staff() or public.is_org_member(organization_id));
create policy domains_staff_manage on public.domains for all
  using (public.is_staff()) with check (public.is_staff());

alter table public.support_tickets enable row level security;
create policy support_tickets_read on public.support_tickets for select
  using (public.is_staff() or public.is_org_member(organization_id));
create policy support_tickets_customer_insert on public.support_tickets for insert
  with check (
    public.is_org_member(organization_id)
    and requested_by = auth.uid()
    and status in ('open','awaiting_approval')
    and completed_at is null
    and quoted_cents is null
  );
create policy support_tickets_staff_manage on public.support_tickets for all
  using (public.is_staff()) with check (public.is_staff());

alter table public.support_ticket_messages enable row level security;
create policy support_ticket_messages_read on public.support_ticket_messages for select
  using (public.is_staff() or (not internal and exists (
    select 1 from public.support_tickets t
    where t.id = ticket_id and public.is_org_member(t.organization_id)
  )));
create policy support_ticket_messages_customer_insert on public.support_ticket_messages for insert
  with check (not internal and author_id = auth.uid() and exists (
    select 1 from public.support_tickets t
    where t.id = ticket_id and public.is_org_member(t.organization_id)
  ));
create policy support_ticket_messages_staff_manage on public.support_ticket_messages for all
  using (public.is_staff()) with check (public.is_staff());

alter table public.support_ticket_attachments enable row level security;
create policy support_ticket_attachments_org_isolation on public.support_ticket_attachments for all
  using (public.is_staff() or exists (
    select 1 from public.support_tickets t
    where t.id = ticket_id and public.is_org_member(t.organization_id)
  ))
  with check (public.is_staff() or exists (
    select 1 from public.support_tickets t
    where t.id = ticket_id and public.is_org_member(t.organization_id)
  ));

alter table public.booking_service_staff enable row level security;
create policy booking_service_staff_org_isolation on public.booking_service_staff for all
  using (public.is_staff() or exists (
    select 1 from public.services s
    where s.id = service_id and public.is_org_member(s.organization_id)
  ))
  with check (public.is_staff() or exists (
    select 1 from public.services s
    where s.id = service_id and public.is_org_member(s.organization_id)
  ));

alter table public.booking_status_history enable row level security;
create policy booking_status_history_org_isolation on public.booking_status_history for all
  using (public.is_staff() or exists (
    select 1 from public.bookings b
    where b.id = booking_id and public.is_org_member(b.organization_id)
  ))
  with check (public.is_staff() or exists (
    select 1 from public.bookings b
    where b.id = booking_id and public.is_org_member(b.organization_id)
  ));

alter table public.customer_intakes enable row level security;
create policy customer_intakes_staff_read on public.customer_intakes for select using (public.is_staff());
create policy customer_intakes_org_read on public.customer_intakes for select using (
  organization_id is not null and public.is_org_member(organization_id)
);
alter table public.enterprise_leads enable row level security;
create policy enterprise_leads_staff on public.enterprise_leads for all using (public.is_staff()) with check (public.is_staff());
alter table public.app_settings enable row level security;
create policy app_settings_public_read on public.app_settings for select using (is_public);
create policy app_settings_staff on public.app_settings for all using (public.is_staff()) with check (public.is_staff());

alter table public.payments enable row level security;
create policy payments_read on public.payments for select
  using (public.is_staff() or (organization_id is not null and public.is_org_member(organization_id)));
create policy payments_staff_manage on public.payments for all
  using (public.is_staff()) with check (public.is_staff());

-- Atomic service-role booking creation. The exclusion constraint remains the final concurrency guard.
create or replace function public.create_booking_atomically(
  p_organization_id uuid,
  p_tenant_site_id uuid,
  p_service_id uuid,
  p_staff_id uuid,
  p_customer_name text,
  p_customer_email text,
  p_customer_phone text,
  p_starts_at timestamptz,
  p_ends_at timestamptz,
  p_locale text,
  p_intake jsonb
) returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_customer uuid;
  v_booking uuid;
begin
  perform pg_advisory_xact_lock(hashtextextended(coalesce(p_staff_id::text, p_organization_id::text) || p_starts_at::text, 0));
  if p_ends_at <= p_starts_at then raise exception 'Invalid booking interval'; end if;
  if exists (
    select 1 from public.bookings b
    where b.organization_id = p_organization_id
      and (p_staff_id is null or b.staff_id = p_staff_id)
      and b.status in ('pending','confirmed')
      and tstzrange(b.starts_at, b.ends_at, '[)') && tstzrange(p_starts_at, p_ends_at, '[)')
  ) then raise exception 'Time slot is no longer available'; end if;

  select id into v_customer from public.booking_customers
    where organization_id = p_organization_id and lower(email) = lower(p_customer_email) limit 1;
  if v_customer is null then
    insert into public.booking_customers(organization_id,name,email,phone,locale)
    values(p_organization_id,p_customer_name,p_customer_email,p_customer_phone,coalesce(p_locale,'en'))
    returning id into v_customer;
  else
    update public.booking_customers set name=p_customer_name,phone=p_customer_phone,updated_at=now() where id=v_customer;
  end if;

  insert into public.bookings(organization_id,tenant_site_id,service_id,staff_id,customer_id,starts_at,ends_at,intake)
  values(p_organization_id,p_tenant_site_id,p_service_id,p_staff_id,v_customer,p_starts_at,p_ends_at,coalesce(p_intake,'{}'))
  returning id into v_booking;
  insert into public.booking_status_history(booking_id,to_status) values(v_booking,'pending');
  return v_booking;
end $$;
revoke all on function public.create_booking_atomically(uuid,uuid,uuid,uuid,text,text,text,timestamptz,timestamptz,text,jsonb) from public, anon, authenticated;

insert into public.packages(slug,name,setup_cents,monthly_cents)
values
  ('ready-website','Ready Website',9900,2000),
  ('booking-platform','Booking Platform',99900,9900)
on conflict(slug) do update
set name=excluded.name,setup_cents=excluded.setup_cents,monthly_cents=excluded.monthly_cents,active=true;

insert into public.site_templates(slug,name,category,tone,config)
values
  ('contractor-bold','Contractor Bold','contractor','bold','{"version":1}'),
  ('contractor-modern','Contractor Modern','contractor','modern','{"version":1}'),
  ('contractor-luxury','Contractor Luxury','contractor','luxury','{"version":1}'),
  ('beauty-feminine','Beauty Feminine','beauty','feminine','{"version":1}'),
  ('beauty-minimal','Beauty Minimal','beauty','minimal','{"version":1}'),
  ('beauty-editorial','Beauty Editorial','beauty','editorial','{"version":1}'),
  ('restaurant-dark','Restaurant Dark','restaurant','dark','{"version":1}'),
  ('restaurant-colorful','Restaurant Colorful','restaurant','colorful','{"version":1}'),
  ('restaurant-upscale','Restaurant Upscale','restaurant','upscale','{"version":1}'),
  ('professional-corporate','Professional Corporate','professional','corporate','{"version":1}'),
  ('professional-clean','Professional Clean','professional','clean','{"version":1}'),
  ('professional-premium','Professional Premium','professional','premium','{"version":1}'),
  ('portfolio-creative','Portfolio Creative','portfolio','creative','{"version":1}'),
  ('portfolio-luxury','Portfolio Luxury','portfolio','luxury','{"version":1}'),
  ('portfolio-simple','Portfolio Simple','portfolio','simple','{"version":1}')
on conflict(slug) do update set name=excluded.name,category=excluded.category,tone=excluded.tone,config=excluded.config,active=true;

update public.site_templates
set config = config || jsonb_build_object(
  'version', 2,
  'heroImage', '/templates/' || category || '-hero.webp',
  'customerHeroUpload', true,
  'codeExport', true
)
where category in ('contractor','beauty','restaurant','professional','portfolio');

insert into public.app_settings(key,value,is_public)
values
  ('support_addons','{"additionalCorrection":2500,"newSection":4900,"newPage":9900,"templateChange":9900,"rushCorrection":4900}',true),
  ('platform_plans','{"readyWebsite":{"setup":9900,"monthly":2000,"corrections":1},"bookingPlatform":{"setup":99900,"monthly":9900,"corrections":2}}',true)
on conflict(key) do update set value=excluded.value,is_public=excluded.is_public,updated_at=now();

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('site-assets','site-assets',true,10485760,array['image/jpeg','image/png','image/webp','image/avif','image/svg+xml'])
on conflict(id) do nothing;

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('intake-assets','intake-assets',false,8388608,array['image/jpeg','image/png','image/webp','image/svg+xml'])
on conflict(id) do nothing;
