create table refresh_token (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null,
  subject varchar(100) not null,
  role varchar(20) not null,
  token_hash varchar(64) not null unique,
  expires_at timestamptz not null,
  rotated_at timestamptz,
  revoked_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index ix_refresh_token_family_id on refresh_token (family_id);
