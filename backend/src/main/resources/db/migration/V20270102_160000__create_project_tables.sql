-- 본문, 사실, 링크, 기술 스택, 요약 패널, 상세 묶음은 프로젝트와 늘 함께 읽고 쓰며 따로 찾지 않아 jsonb로 둔다
create table project (
  id uuid primary key default gen_random_uuid(),
  sort_order int not null,
  kicker varchar(100) not null,
  title varchar(200) not null,
  paragraphs jsonb not null,
  facts jsonb not null,
  links jsonb not null,
  tech_groups jsonb not null,
  panel jsonb,
  detail_groups jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint ck_project_paragraphs check (jsonb_typeof(paragraphs) = 'array'),
  constraint ck_project_facts check (jsonb_typeof(facts) = 'array'),
  constraint ck_project_links check (jsonb_typeof(links) = 'array'),
  constraint ck_project_tech_groups check (jsonb_typeof(tech_groups) = 'array'),
  constraint ck_project_panel check (jsonb_typeof(panel) = 'object'),
  constraint ck_project_detail_groups check (jsonb_typeof(detail_groups) = 'array')
);

-- 사용 중인 파일을 외래 키로 가려내므로 화면 캡처는 jsonb에 넣지 않는다
create table project_slide (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references project (id),
  sort_order int not null,
  caption varchar(200) not null,
  alt varchar(300) not null,
  stored_file_id uuid references stored_file (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index ix_project_slide_project_id on project_slide (project_id);
create index ix_project_slide_stored_file_id on project_slide (stored_file_id);
