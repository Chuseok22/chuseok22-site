create table profile (
  id uuid primary key default gen_random_uuid(),
  name varchar(50) not null,
  english_name varchar(100) not null,
  role varchar(100) not null,
  intro_line_first varchar(200) not null,
  intro_line_second varchar(200) not null,
  email varchar(255),
  github_url varchar(500),
  linkedin_url varchar(500),
  avatar_file_id uuid references stored_file (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 프로필은 소유자 한 명뿐이라 한 행만 허용한다
create unique index ux_profile_singleton on profile ((true));
