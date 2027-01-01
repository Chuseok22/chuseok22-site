package com.chuseok22.www.timeline.application.service;

import com.chuseok22.www.common.application.exception.CustomException;
import com.chuseok22.www.common.application.exception.ErrorCode;
import com.chuseok22.www.common.application.service.SortOrders;
import com.chuseok22.www.timeline.application.dto.request.TimelineItemSaveRequest;
import com.chuseok22.www.timeline.application.dto.response.TimelineItemResponse;
import com.chuseok22.www.timeline.application.dto.response.TimelineResponse;
import com.chuseok22.www.timeline.core.type.TimelineMonth;
import com.chuseok22.www.timeline.infrastructure.entity.TimelineItem;
import com.chuseok22.www.timeline.infrastructure.entity.TimelineSetting;
import com.chuseok22.www.timeline.infrastructure.repository.TimelineItemRepository;
import com.chuseok22.www.timeline.infrastructure.repository.TimelineSettingRepository;
import java.util.List;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class TimelineService {

  private final TimelineItemRepository timelineItemRepository;
  private final TimelineSettingRepository timelineSettingRepository;

  @Transactional(readOnly = true)
  public TimelineResponse getTimeline() {
    TimelineMonth asOf = timelineSettingRepository.findFirstBy().map(TimelineSetting::getAsOf).orElse(null);
    List<TimelineItemResponse> items = timelineItemRepository.findAllByOrderBySortOrder().stream()
        .map(TimelineItemResponse::from)
        .toList();
    return new TimelineResponse(asOf, items);
  }

  @Transactional
  public TimelineMonth saveAsOf(TimelineMonth asOf) {
    TimelineSetting setting = timelineSettingRepository.findFirstBy()
        .orElseGet(() -> TimelineSetting.builder().build());
    setting.update(asOf);
    return timelineSettingRepository.save(setting).getAsOf();
  }

  @Transactional
  public TimelineItemResponse createItem(TimelineItemSaveRequest request) {
    TimelineItem item = TimelineItem.builder()
        .sortOrder(SortOrders.next(timelineItemRepository.findAll()))
        .label(request.label())
        .category(request.category())
        .start(request.start())
        .end(request.end().month())
        .tier(request.tier())
        .periodLabel(request.periodLabel())
        .build();
    return TimelineItemResponse.from(timelineItemRepository.save(item));
  }

  @Transactional
  public TimelineItemResponse updateItem(UUID id, TimelineItemSaveRequest request) {
    TimelineItem item = findItem(id);
    item.update(request.label(), request.category(), request.start(), request.end().month(), request.tier(),
        request.periodLabel());
    return TimelineItemResponse.from(item);
  }

  @Transactional
  public void deleteItem(UUID id) {
    timelineItemRepository.delete(findItem(id));
  }

  @Transactional
  public void updateOrder(List<UUID> ids) {
    SortOrders.apply(timelineItemRepository.findAll(), ids);
  }

  private TimelineItem findItem(UUID id) {
    return timelineItemRepository.findById(id)
        .orElseThrow(() -> new CustomException(ErrorCode.TIMELINE_ITEM_NOT_FOUND));
  }
}
