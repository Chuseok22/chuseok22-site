package com.chuseok22.www.post.core.constant;

import com.fasterxml.jackson.annotation.JsonValue;
import java.util.Arrays;
import java.util.Locale;

public enum PostStatus {
  DRAFT,
  // 공개로 저장했지만 공개 시각이 아직 오지 않은 글. 시각이 지나면 따로 저장하지 않아도 PUBLISHED가 된다
  SCHEDULED,
  PUBLISHED;

  public static PostStatus from(String value) {
    return Arrays.stream(values())
        .filter(status -> status.toJson().equals(value))
        .findFirst()
        .orElseThrow(() -> new IllegalArgumentException("모르는 글 상태입니다"));
  }

  @JsonValue
  String toJson() {
    return name().toLowerCase(Locale.ROOT);
  }
}
