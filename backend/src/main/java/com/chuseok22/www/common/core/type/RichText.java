package com.chuseok22.www.common.core.type;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;
import jakarta.validation.constraints.AssertTrue;
import java.util.List;

// JSON에서는 조각 배열 그대로다: ["보통 글", {"text": "강조한 글", "emphasis": "underline"}]
public record RichText(@JsonValue List<RichSegment> segments) {

  private static final int MAX_LENGTH = 2000;

  @JsonCreator(mode = JsonCreator.Mode.DELEGATING)
  public RichText {
    segments = List.copyOf(segments);
  }

  @AssertTrue(message = "본문을 입력해 주세요")
  public boolean isFilled() {
    return segments.stream().anyMatch(segment -> !segment.text().isBlank());
  }

  @AssertTrue(message = "본문은 " + MAX_LENGTH + "자 이하로 입력해 주세요")
  public boolean isWithinMaxLength() {
    return segments.stream().mapToInt(segment -> segment.text().length()).sum() <= MAX_LENGTH;
  }
}
