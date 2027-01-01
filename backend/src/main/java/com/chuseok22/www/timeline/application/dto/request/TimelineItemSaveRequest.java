package com.chuseok22.www.timeline.application.dto.request;

import com.chuseok22.www.timeline.core.constant.TimelineCategory;
import com.chuseok22.www.timeline.core.constant.TimelineTier;
import com.chuseok22.www.timeline.core.type.TimelineEnd;
import com.chuseok22.www.timeline.core.type.TimelineMonth;
import jakarta.validation.Valid;
import jakarta.validation.constraints.AssertTrue;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record TimelineItemSaveRequest(
    @NotBlank(message = "이름을 입력해 주세요")
    @Size(max = 100, message = "이름은 100자 이하로 입력해 주세요")
    String label,

    @NotNull(message = "분류를 선택해 주세요")
    TimelineCategory category,

    @NotNull(message = "시작하는 달을 입력해 주세요")
    @Valid
    TimelineMonth start,

    @NotNull(message = "끝나는 달을 입력하거나 진행 중을 선택해 주세요")
    @Valid
    TimelineEnd end,

    @NotNull(message = "보기 범위를 선택해 주세요")
    TimelineTier tier,

    @NotBlank(message = "기간 문구를 입력해 주세요")
    @Size(max = 100, message = "기간 문구는 100자 이하로 입력해 주세요")
    String periodLabel
) {

  @AssertTrue(message = "시작하는 달이 끝나는 달보다 늦을 수 없습니다")
  public boolean isPeriodOrdered() {
    return start == null || end == null || end.month() == null || start.compareTo(end.month()) <= 0;
  }
}
