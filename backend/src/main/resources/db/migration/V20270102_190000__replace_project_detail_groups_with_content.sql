-- 상세 묶음을 마크다운 글 하나로 바꾼다. 묶음 제목은 ##, 항목 이름은 ###, 요약과 내용은 그 아래 문단이 된다
alter table project add column content text;

-- 평문이 마크다운 기호로 읽히지 않게 막는다. 기호가 될 수 있는 자리의 글자 앞에만 \를 넣는다.
-- 줄 앞 공백은 화면에 보이지 않지만 코드 블록이 될 수 있어 지운다
create function pg_temp.escape_markdown(plain text) returns text language sql immutable as $$
  select
    regexp_replace(
      regexp_replace(
        regexp_replace(
          regexp_replace(
            regexp_replace(
              regexp_replace(plain, '\r\n?', E'\n', 'g'),
              '^[ \t]+|[ \t]+$', '', 'gn'),
            -- 강조, 코드, 링크와 그림, 태그, 취소선, 표, 제목
            '([\\`*_\[<~|#])', '\\\1', 'g'),
          -- 태그처럼 풀리는 &lt; 모양. 주소와 메일은 저절로 링크가 되지만, 위에서 넣은 \가 주소에 섞이지 않게 한다
          '&(?=#?[[:alnum:]]+;)|:(?=//)|(?<=www)\.|(?<=[[:alnum:]._+-])@', '\\\&', 'gi'),
        -- 줄 앞의 목록, 인용, 선, 표의 정렬 줄
        '^([-+=>:])', '\\\1', 'gn'),
      -- 줄 앞의 번호 목록
      '^(\d{1,9})([.)])(?=\s|$)', '\1\\\2', 'gn');
$$;

-- 제목은 한 줄이어야 한다
create function pg_temp.to_heading(level text, plain text) returns text language sql immutable as $$
  select level || ' ' || pg_temp.escape_markdown(btrim(regexp_replace(plain, '\s+', ' ', 'g')));
$$;

update project
set content = coalesce((
  select string_agg(
    pg_temp.to_heading('##', detail.item ->> 'title') || coalesce(E'\n\n' || (
      select string_agg(
        concat_ws(
          E'\n\n',
          pg_temp.to_heading('###', detail_row.item ->> 'label'),
          nullif(pg_temp.escape_markdown(detail_row.item ->> 'summary'), ''),
          nullif(pg_temp.escape_markdown(detail_row.item ->> 'body'), '')),
        E'\n\n' order by detail_row.position)
      from jsonb_array_elements(detail.item -> 'rows') with ordinality as detail_row (item, position)
    ), ''),
    E'\n\n' order by detail.position)
  from jsonb_array_elements(project.detail_groups) with ordinality as detail (item, position)
), '');

drop function pg_temp.to_heading(text, text);
drop function pg_temp.escape_markdown(text);

alter table project
  alter column content set not null,
  drop column detail_groups;

-- 상세 글이 media:<파일 id>로 가리키는 파일. 외래 키가 있어야 쓰지 않는 파일로 판별되거나 지워지지 않는다
create table project_content_image (
  project_id uuid not null references project (id),
  stored_file_id uuid not null references stored_file (id),
  primary key (project_id, stored_file_id)
);

create index ix_project_content_image_stored_file_id on project_content_image (stored_file_id);
