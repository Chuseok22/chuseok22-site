create table timeline_setting (
  id uuid primary key default gen_random_uuid(),
  as_of_year int not null,
  as_of_month int not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint ck_timeline_setting_as_of_month check (as_of_month between 1 and 12)
);

-- 기준 달은 타임라인 전체에 하나라 한 행만 허용한다
create unique index ux_timeline_setting_singleton on timeline_setting ((true));

create table timeline_item (
  id uuid primary key default gen_random_uuid(),
  sort_order int not null,
  label varchar(100) not null,
  category varchar(16) not null,
  start_year int not null,
  start_month int not null,
  -- 둘 다 비어 있으면 진행 중이다
  end_year int,
  end_month int,
  tier varchar(16) not null,
  period_label varchar(100) not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint ck_timeline_item_category check (category in ('PROJECT', 'CAREER', 'ACTIVITY', 'EDUCATION')),
  constraint ck_timeline_item_tier check (tier in ('MAJOR', 'ALL')),
  constraint ck_timeline_item_start_month check (start_month between 1 and 12),
  constraint ck_timeline_item_end_month check (end_month between 1 and 12),
  constraint ck_timeline_item_end_pair check ((end_year is null) = (end_month is null)),
  constraint ck_timeline_item_period check ((start_year, start_month) <= (end_year, end_month))
);
