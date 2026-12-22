create table stored_file (
  id uuid primary key default gen_random_uuid(),
  storage_key varchar(512) not null unique,
  kind varchar(16) not null,
  visibility varchar(16) not null,
  content_type varchar(255) not null,
  size_bytes bigint not null,
  sha256 varchar(64) not null,
  width int,
  height int,
  original_filename varchar(255),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint ck_stored_file_kind check (kind in ('IMAGE', 'DOCUMENT', 'VIDEO')),
  constraint ck_stored_file_visibility check (visibility in ('PUBLIC', 'PRIVATE')),
  constraint ck_stored_file_size_bytes check (size_bytes > 0),
  -- char(64) 대신 varchar + 정규식: Hibernate validate와 맞고 소문자 16진수 64자를 강제한다
  constraint ck_stored_file_sha256 check (sha256 ~ '^[0-9a-f]{64}$'),
  constraint ck_stored_file_image_dimensions check (kind <> 'IMAGE' or (width > 0 and height > 0)),
  constraint ck_stored_file_original_filename check (kind not in ('DOCUMENT', 'VIDEO') or original_filename is not null),
  -- 공개 구분과 저장 키 접두사가 어긋나면 비공개 파일이 공개 경로로 노출될 수 있다
  constraint ck_stored_file_storage_key_prefix check (
    (visibility = 'PUBLIC' and storage_key like 'public/%')
    or (visibility = 'PRIVATE' and storage_key like 'private/%')
  )
);
