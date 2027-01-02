package com.chuseok22.www.storedfile.core.type;

import java.util.Set;
import java.util.UUID;
import java.util.regex.Pattern;
import java.util.stream.Collectors;
import lombok.AccessLevel;
import lombok.NoArgsConstructor;

/**
 * 본문은 파일을 {@code media:<파일 id>}로 가리킨다. 예: {@code ![설명](media:0190a5d2-...)}
 * 코드 블록 안의 글자도 참조로 본다. 코드인지 잘못 가려 실제로 쓰는 파일이 지워지는 것보다, 쓰지 않는 파일이 남는 편이 낫다.
 */
@NoArgsConstructor(access = AccessLevel.PRIVATE)
public final class MediaReferences {

  private static final Pattern REFERENCE = Pattern.compile(
      "\\bmedia:([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\\b", Pattern.CASE_INSENSITIVE);

  public static Set<UUID> findFileIds(String content) {
    return REFERENCE.matcher(content).results()
        .map(match -> UUID.fromString(match.group(1)))
        .collect(Collectors.toSet());
  }
}
