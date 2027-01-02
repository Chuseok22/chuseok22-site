-- 목록에 보이는 요약과 상세 화면의 주소. 이미 저장된 프로젝트의 글은 그대로 두고, 새 칸만 임시 값으로 채운다.
-- 주소는 비어 있을 수 없으므로 순서대로 project-1, project-2를 주고, 관리자가 고친다
alter table project
  add column slug varchar(100),
  add column english_name varchar(100),
  add column summary varchar(200) not null default '',
  add column role varchar(100) not null default '',
  add column achievement varchar(200),
  add column work_title varchar(100) not null default '',
  add column work_items jsonb not null default '[]';

update project
set slug = numbered.slug
from (
  select id, 'project-' || row_number() over (order by sort_order, id) as slug
  from project
) numbered
where project.id = numbered.id;

alter table project
  alter column slug set not null,
  alter column summary drop default,
  alter column role drop default,
  alter column work_title drop default,
  alter column work_items drop default,
  add constraint ux_project_slug unique (slug),
  add constraint ck_project_slug check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  add constraint ck_project_work_items check (jsonb_typeof(work_items) = 'array');
