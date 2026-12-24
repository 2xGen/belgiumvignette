-- =============================================================================
-- BelgiumVignette Business leads (separate from consumer email subscribers)
-- Run in the Supabase SQL Editor. Safe to re-run.
-- =============================================================================

create table if not exists public.business_leads (
  id uuid primary key default gen_random_uuid(),
  company_name text not null,
  contact_name text not null,
  email text not null,
  phone text,
  company_country text not null,
  business_type text not null
    check (business_type in (
      'car_rental',
      'leasing',
      'corporate_fleet',
      'dealership_garage',
      'logistics_delivery',
      'fleet_management',
      'other'
    )),
  estimated_vehicle_count integer not null
    check (estimated_vehicle_count >= 1 and estimated_vehicle_count <= 1000000),
  vehicle_registration_countries text[] not null default '{}',
  preferred_vignette_types text[] not null default '{}',
  interested_features text[] not null default '{}',
  additional_requirements text,
  consent_given boolean not null default false,
  consent_timestamp timestamptz not null,
  consent_version text not null,
  language text not null default 'en',
  source_page text not null default '/en/business',
  lead_status text not null default 'new'
    check (lead_status in (
      'new',
      'contacted',
      'qualified',
      'follow_up',
      'converted',
      'closed',
      'withdrawn'
    )),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint business_leads_email_key unique (email),
  constraint business_leads_consent_required check (consent_given = true)
);

comment on table public.business_leads is
  'B2B interest registrations for the proposed BelgiumVignette Business service. Not added to the consumer mailing list.';

create index if not exists idx_business_leads_status
  on public.business_leads (lead_status, created_at desc);

create index if not exists idx_business_leads_country
  on public.business_leads (company_country);

create index if not exists idx_business_leads_type
  on public.business_leads (business_type);

drop trigger if exists business_leads_updated_at on public.business_leads;

create trigger business_leads_updated_at
  before update on public.business_leads
  for each row
  execute function public.belgium_vignette_set_updated_at();

alter table public.business_leads enable row level security;

revoke all on table public.business_leads from anon, authenticated;
grant all on table public.business_leads to service_role;
