package com.chuseok22.www.storedfile.infrastructure.repository;

import java.util.List;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

/**
 * stored_file을 가리키는 외래 키를 DB에서 찾아 어디서도 쓰지 않는 파일을 고른다.
 * 새 도메인은 외래 키만 걸면 여기에 자동으로 잡힌다. 본문 안에서만 참조하면 잡히지 않으므로 연결 테이블을 두어야 하고,
 * 외래 키에 on delete cascade나 set null을 걸면 사용 중인 파일도 지워지므로 기본 동작을 유지해야 한다.
 */
@Repository
@RequiredArgsConstructor
public class UnusedStoredFileFinder {

  // 테이블과 컬럼 이름은 DB 카탈로그에서 오고 regclass와 %I가 따옴표를 처리한다
  private static final String NOT_REFERENCED_CONDITIONS = """
      select format(' and not exists (select 1 from %s r where r.%I = f.id)', c.conrelid::regclass, a.attname)
      from pg_constraint c
      join pg_attribute a on a.attrelid = c.conrelid and a.attnum = c.conkey[1]
      where c.contype = 'f' and c.confrelid = 'stored_file'::regclass
      """;

  private final JdbcTemplate jdbcTemplate;

  public List<UUID> findUnusedIds() {
    String conditions = String.join("", jdbcTemplate.queryForList(NOT_REFERENCED_CONDITIONS, String.class));
    return jdbcTemplate.queryForList("select f.id from stored_file f where true" + conditions, UUID.class);
  }
}
