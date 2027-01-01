create table career (
  id uuid primary key default gen_random_uuid(),
  sort_order int not null,
  organization varchar(100) not null,
  role varchar(100) not null,
  employer varchar(100) not null,
  period varchar(50) not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 숫자와 펼침 항목은 한 일과 늘 함께 읽고 쓰며 따로 찾지 않아 jsonb 배열로 둔다
create table career_feature (
  id uuid primary key default gen_random_uuid(),
  career_id uuid not null references career (id),
  sort_order int not null,
  title varchar(200) not null,
  body jsonb not null,
  stats_title varchar(100),
  stats jsonb not null,
  accordion_rows jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint ck_career_feature_body check (jsonb_typeof(body) = 'array'),
  constraint ck_career_feature_stats check (jsonb_typeof(stats) = 'array'),
  constraint ck_career_feature_accordion_rows check (jsonb_typeof(accordion_rows) = 'array')
);

create index ix_career_feature_career_id on career_feature (career_id);
