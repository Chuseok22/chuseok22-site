package com.chuseok22.www.timeline.application.dto.response;

import com.chuseok22.www.timeline.core.constant.TimelineCategory;
import com.chuseok22.www.timeline.core.constant.TimelineTier;
import com.chuseok22.www.timeline.core.type.TimelineEnd;
import com.chuseok22.www.timeline.core.type.TimelineMonth;
import com.chuseok22.www.timeline.infrastructure.entity.TimelineItem;
import java.util.UUID;

public record TimelineItemResponse(
    UUID id,
    String label,
    TimelineCategory category,
    TimelineMonth start,
    TimelineEnd end,
    TimelineTier tier,
    String periodLabel
) {

  public static TimelineItemResponse from(TimelineItem item) {
    return new TimelineItemResponse(item.getId(), item.getLabel(), item.getCategory(), item.getStart(),
        new TimelineEnd(item.getEnd()), item.getTier(), item.getPeriodLabel());
  }
}
