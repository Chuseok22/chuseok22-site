package com.chuseok22.www.common.core.type;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;
import java.util.Map;
import java.util.Set;

// 강조가 없으면 emphasis는 null이고 JSON에서는 문자열 하나가 된다
public record RichSegment(String text, String emphasis) {

  private static final Set<String> EMPHASES = Set.of("underline", "bold");

  public RichSegment {
    if (text.isEmpty() || (emphasis != null && !EMPHASES.contains(emphasis))) {
      throw new IllegalArgumentException("허용하지 않는 본문 조각입니다");
    }
  }

  // 숫자를 문자열로 바꾸거나 모르는 필드를 무시하지 않도록 모양을 직접 확인한다
  @JsonCreator(mode = JsonCreator.Mode.DELEGATING)
  static RichSegment fromJson(Object json) {
    if (json instanceof String text) {
      return new RichSegment(text, null);
    }
    if (json instanceof Map<?, ?> fields && fields.size() == 2
        && fields.get("text") instanceof String text
        && fields.get("emphasis") instanceof String emphasis) {
      return new RichSegment(text, emphasis);
    }
    throw new IllegalArgumentException("본문 조각의 모양이 올바르지 않습니다");
  }

  @JsonValue
  Object toJson() {
    return emphasis == null ? text : new EmphasizedText(text, emphasis);
  }

  private record EmphasizedText(String text, String emphasis) {
  }
}
