package com.chuseok22.www.timeline.core.type;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;
import jakarta.validation.Valid;
import java.util.Map;

// 진행 중이면 month는 null이고 JSON에서는 "ongoing"이 된다
public record TimelineEnd(@Valid TimelineMonth month) {

  private static final String ONGOING = "ongoing";

  // 문자열과 객체 두 모양을 받으므로 직접 확인한다
  @JsonCreator(mode = JsonCreator.Mode.DELEGATING)
  static TimelineEnd fromJson(Object json) {
    if (ONGOING.equals(json)) {
      return new TimelineEnd(null);
    }
    if (json instanceof Map<?, ?> fields && fields.size() == 2
        && fields.get("year") instanceof Integer year
        && fields.get("month") instanceof Integer month) {
      return new TimelineEnd(new TimelineMonth(year, month));
    }
    throw new IllegalArgumentException("끝나는 달의 모양이 올바르지 않습니다");
  }

  @JsonValue
  Object toJson() {
    return month == null ? ONGOING : month;
  }
}
