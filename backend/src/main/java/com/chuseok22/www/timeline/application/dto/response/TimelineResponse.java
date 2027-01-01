package com.chuseok22.www.timeline.application.dto.response;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.chuseok22.www.timeline.core.type.TimelineMonth;
import java.util.List;

public record TimelineResponse(
    // 기준 달을 저장한 적이 없으면 null이다
    @JsonInclude(JsonInclude.Include.ALWAYS) TimelineMonth asOf,
    List<TimelineItemResponse> items
) {
}
