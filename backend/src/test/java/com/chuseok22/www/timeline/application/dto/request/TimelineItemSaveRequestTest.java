package com.chuseok22.www.timeline.application.dto.request;

import static org.assertj.core.api.Assertions.assertThat;

import com.chuseok22.www.timeline.core.constant.TimelineCategory;
import com.chuseok22.www.timeline.core.constant.TimelineTier;
import com.chuseok22.www.timeline.core.type.TimelineEnd;
import com.chuseok22.www.timeline.core.type.TimelineMonth;
import jakarta.validation.ConstraintViolation;
import jakarta.validation.Validation;
import jakarta.validation.Validator;
import java.util.List;
import org.junit.jupiter.api.Test;

class TimelineItemSaveRequestTest {

  private static final String REVERSED_PERIOD = "시작하는 달이 끝나는 달보다 늦을 수 없습니다";
  private static final String INVALID_MONTH = "달은 1월부터 12월 사이로 입력해 주세요";

  private final Validator validator = Validation.buildDefaultValidatorFactory().getValidator();

  @Test
  void endOnOrAfterStart_isAccepted() {
    assertThat(messages(month(2026, 7), month(2026, 7))).isEmpty();
    assertThat(messages(month(2025, 12), month(2026, 1))).isEmpty();
    assertThat(messages(month(2026, 7), null)).isEmpty();
  }

  @Test
  void endBeforeStart_isRejected() {
    assertThat(messages(month(2026, 7), month(2026, 6))).containsExactly(REVERSED_PERIOD);
    assertThat(messages(month(2026, 1), month(2025, 12))).containsExactly(REVERSED_PERIOD);
  }

  @Test
  void monthOutOfRange_isRejected() {
    assertThat(messages(month(2026, 0), null)).containsExactly(INVALID_MONTH);
    assertThat(messages(month(2026, 1), month(2026, 13))).containsExactly(INVALID_MONTH);
  }

  private TimelineMonth month(int year, int month) {
    return new TimelineMonth(year, month);
  }

  private List<String> messages(TimelineMonth start, TimelineMonth end) {
    TimelineItemSaveRequest request = new TimelineItemSaveRequest(
        "항목", TimelineCategory.PROJECT, start, new TimelineEnd(end), TimelineTier.MAJOR, "기간");
    return validator.validate(request).stream().map(ConstraintViolation::getMessage).toList();
  }
}
