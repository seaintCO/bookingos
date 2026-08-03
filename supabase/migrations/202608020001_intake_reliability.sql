-- Public intake retries must be idempotent and partial upload failures visible.
alter table public.customer_intakes
  add column if not exists idempotency_key text;

create unique index if not exists customer_intakes_idempotency_key_idx
  on public.customer_intakes (idempotency_key)
  where idempotency_key is not null;

alter table public.customer_intakes
  drop constraint if exists customer_intakes_status_check;

alter table public.customer_intakes
  add constraint customer_intakes_status_check check (
    status in ('received','payment_pending','paid','building','review','approved','published','cancelled','failed')
  );

update storage.buckets
set allowed_mime_types = array['image/jpeg','image/png','image/webp']
where id = 'intake-assets';

