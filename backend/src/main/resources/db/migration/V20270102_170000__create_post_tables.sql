create table post_category (
  id uuid primary key default gen_random_uuid(),
  sort_order int not null,
  name varchar(50) not null,
  slug varchar(100) not null unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint ck_post_category_slug check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$')
);

create unique index ux_post_category_name on post_category (lower(name));

-- name_key는 대소문자를 무시하고 같은 태그를 찾는 값이다. 길이가 늘어나는 소문자가 있어 name보다 길게 둔다
create table post_tag (
  id uuid primary key default gen_random_uuid(),
  name varchar(50) not null,
  name_key varchar(150) not null unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table post (
  id uuid primary key default gen_random_uuid(),
  slug varchar(100) not null unique,
  title varchar(200) not null,
  summary varchar(300) not null,
  content text not null,
  category_id uuid not null references post_category (id),
  cover_image_id uuid references stored_file (id),
  thumbnail jsonb,
  published boolean not null,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint ck_post_slug check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  constraint ck_post_thumbnail check (jsonb_typeof(thumbnail) = 'object'),
  constraint ck_post_published_at check (not published or published_at is not null)
);

create index ix_post_category_id on post (category_id);
create index ix_post_cover_image_id on post (cover_image_id);
create index ix_post_published_at on post (published_at desc, id desc);

create table post_tag_mapping (
  post_id uuid not null references post (id),
  post_tag_id uuid not null references post_tag (id),
  primary key (post_id, post_tag_id)
);

create index ix_post_tag_mapping_post_tag_id on post_tag_mapping (post_tag_id);

-- 본문이 media:<파일 id>로 가리키는 파일. 외래 키가 있어야 쓰지 않는 파일로 판별되거나 지워지지 않는다
create table post_content_image (
  post_id uuid not null references post (id),
  stored_file_id uuid not null references stored_file (id),
  primary key (post_id, stored_file_id)
);

create index ix_post_content_image_stored_file_id on post_content_image (stored_file_id);
