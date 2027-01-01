create table record_group (
  id uuid primary key default gen_random_uuid(),
  sort_order int not null,
  title varchar(100) not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table record_row (
  id uuid primary key default gen_random_uuid(),
  group_id uuid not null references record_group (id),
  sort_order int not null,
  period varchar(50) not null,
  title varchar(200) not null,
  description varchar(500),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index ix_record_row_group_id on record_row (group_id);

create table qualification (
  id uuid primary key default gen_random_uuid(),
  sort_order int not null,
  name varchar(100) not null,
  description varchar(200) not null,
  issuer varchar(100) not null,
  date varchar(50) not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
