create table approach (
  id uuid primary key default gen_random_uuid(),
  sort_order int not null,
  title varchar(100) not null,
  body jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint ck_approach_body check (jsonb_typeof(body) = 'array')
);
