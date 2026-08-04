-- Non-AI revenue operations: IDS, configurable rules, goals and visual reporting.
create table if not exists public.sales_issues (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  created_by uuid not null references auth.users(id),
  owner_id uuid references auth.users(id) on delete set null,
  title text not null check(char_length(title) between 2 and 180),
  identify text not null,
  discuss text,
  solve text,
  priority text not null default 'normal' check(priority in ('low','normal','high','urgent')),
  status text not null default 'identified' check(status in ('identified','discussing','solved','closed')),
  due_at timestamptz,
  solved_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.automation_settings (
  organization_id uuid primary key references public.organizations(id) on delete cascade,
  auto_task_new_lead boolean not null default true,
  new_lead_follow_up_hours integer not null default 24 check(new_lead_follow_up_hours between 1 and 168),
  stale_lead_days integer not null default 3 check(stale_lead_days between 1 and 90),
  require_call_outcome boolean not null default true,
  updated_at timestamptz not null default now()
);

create table if not exists public.sales_goals (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  owner_id uuid references auth.users(id) on delete cascade,
  period_start date not null,
  period_end date not null,
  calls_target integer not null default 0,
  meetings_target integer not null default 0,
  revenue_target_cents bigint not null default 0,
  created_at timestamptz not null default now(),
  unique nulls not distinct(organization_id,owner_id,period_start)
);

create index if not exists sales_issues_org_status_idx on public.sales_issues(organization_id,status,priority,created_at desc);
create index if not exists sales_goals_org_period_idx on public.sales_goals(organization_id,period_start,period_end);

alter table public.sales_issues enable row level security;
alter table public.automation_settings enable row level security;
alter table public.sales_goals enable row level security;

drop policy if exists sales_issues_read on public.sales_issues;
create policy sales_issues_read on public.sales_issues for select using(public.is_org_member(organization_id));
drop policy if exists sales_issues_insert on public.sales_issues;
create policy sales_issues_insert on public.sales_issues for insert with check(public.is_org_member(organization_id) and created_by=auth.uid());
drop policy if exists sales_issues_update on public.sales_issues;
create policy sales_issues_update on public.sales_issues for update using(public.is_org_member(organization_id));
drop policy if exists automation_read on public.automation_settings;
create policy automation_read on public.automation_settings for select using(public.is_org_member(organization_id));
drop policy if exists automation_manage on public.automation_settings;
create policy automation_manage on public.automation_settings for all using(public.has_org_role(organization_id,array['owner','admin','manager']::public.organization_role[])) with check(public.has_org_role(organization_id,array['owner','admin','manager']::public.organization_role[]));
drop policy if exists goals_read on public.sales_goals;
create policy goals_read on public.sales_goals for select using(public.is_org_member(organization_id));
drop policy if exists goals_manage on public.sales_goals;
create policy goals_manage on public.sales_goals for all using(public.has_org_role(organization_id,array['owner','admin','manager']::public.organization_role[])) with check(public.has_org_role(organization_id,array['owner','admin','manager']::public.organization_role[]));

drop trigger if exists sales_issues_updated on public.sales_issues;
create trigger sales_issues_updated before update on public.sales_issues for each row execute function public.set_updated_at();
drop trigger if exists automation_settings_updated on public.automation_settings;
create trigger automation_settings_updated before update on public.automation_settings for each row execute function public.set_updated_at();

insert into public.automation_settings(organization_id)
select id from public.organizations on conflict(organization_id) do nothing;

create or replace function public.initialize_automation_settings() returns trigger language plpgsql security definer set search_path='' as $$
begin insert into public.automation_settings(organization_id) values(new.id) on conflict do nothing; return new; end $$;
drop trigger if exists organization_automation_defaults on public.organizations;
create trigger organization_automation_defaults after insert on public.organizations for each row execute function public.initialize_automation_settings();

create or replace function public.automate_new_lead_follow_up() returns trigger language plpgsql security definer set search_path='' as $$
declare settings public.automation_settings; creator uuid; company_name text;
begin
 select * into settings from public.automation_settings where organization_id=new.organization_id;
 if not found or not settings.auto_task_new_lead then return new; end if;
 select coalesce(new.owner_id,c.created_by,o.created_by) into creator from public.organizations o left join public.lead_campaigns c on c.id=new.campaign_id where o.id=new.organization_id;
 select name into company_name from public.companies where id=new.company_id;
 if creator is not null then
  insert into public.tasks(organization_id,assignee_id,created_by,lead_id,title,notes,priority,status,due_at)
  values(new.organization_id,coalesce(new.owner_id,creator),creator,new.id,'Contact '||coalesce(company_name,'new lead'),'Automatically created by the new-lead follow-up rule.','high','open',now()+make_interval(hours=>settings.new_lead_follow_up_hours));
 end if;
 return new;
end $$;
drop trigger if exists new_lead_follow_up on public.leads;
create trigger new_lead_follow_up after insert on public.leads for each row execute function public.automate_new_lead_follow_up();

create or replace function public.report_daily_metrics(target_organization_id uuid, number_of_days integer default 30)
returns table(day date,leads bigint,calls bigint,meetings bigint,won_revenue_cents bigint)
language sql stable security invoker set search_path='' as $$
 with metric_days as (select generated_at::date as metric_day from generate_series(current_date - (greatest(1,least(number_of_days,90)) - 1),current_date,interval '1 day') as generated_at)
 select d.metric_day,
  (select count(*) from public.leads l where l.organization_id=target_organization_id and l.created_at::date=d.metric_day),
  (select count(*) from public.activities a where a.organization_id=target_organization_id and a.type='call' and a.occurred_at::date=d.metric_day),
  (select count(*) from public.activities a where a.organization_id=target_organization_id and a.type='meeting' and a.occurred_at::date=d.metric_day),
  coalesce((select sum(o.value_cents) from public.opportunities o where o.organization_id=target_organization_id and o.status='won' and o.closed_at::date=d.metric_day),0)
 from metric_days d order by d.metric_day;
$$;

