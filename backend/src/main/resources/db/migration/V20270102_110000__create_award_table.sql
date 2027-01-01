create table award (
  id uuid primary key default gen_random_uuid(),
  sort_order int not null,
  year_label varchar(7) not null,
  title varchar(100) not null,
  description varchar(300) not null,
  source varchar(100) not null,
  date_label varchar(17) not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
