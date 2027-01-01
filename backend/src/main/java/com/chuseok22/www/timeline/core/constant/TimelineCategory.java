package com.chuseok22.www.timeline.core.constant;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;
import java.util.Arrays;
import java.util.Locale;

public enum TimelineCategory {
  PROJECT,
  CAREER,
  ACTIVITY,
  EDUCATION;

  // 기본 변환은 숫자를 순번으로 받아들이므로 정해진 이름만 직접 확인한다
  @JsonCreator
  static TimelineCategory fromJson(String json) {
    return Arrays.stream(values())
        .filter(value -> value.toJson().equals(json))
        .findFirst()
        .orElseThrow(() -> new IllegalArgumentException("모르는 분류입니다"));
  }

  @JsonValue
  String toJson() {
    return name().toLowerCase(Locale.ROOT);
  }
}
