package com.chuseok22.www.timeline.application.controller;

import com.chuseok22.www.common.application.dto.request.OrderUpdateRequest;
import com.chuseok22.www.timeline.application.dto.request.TimelineItemSaveRequest;
import com.chuseok22.www.timeline.application.dto.response.TimelineItemResponse;
import com.chuseok22.www.timeline.application.service.TimelineService;
import com.chuseok22.www.timeline.core.type.TimelineMonth;
import jakarta.validation.Valid;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin/timeline")
@RequiredArgsConstructor
public class TimelineAdminController {

  private final TimelineService timelineService;

  @PutMapping("/as-of")
  public TimelineMonth saveAsOf(@Valid @RequestBody TimelineMonth asOf) {
    return timelineService.saveAsOf(asOf);
  }

  @PostMapping("/items")
  @ResponseStatus(HttpStatus.CREATED)
  public TimelineItemResponse createItem(@Valid @RequestBody TimelineItemSaveRequest request) {
    return timelineService.createItem(request);
  }

  @PutMapping("/items/{id}")
  public TimelineItemResponse updateItem(@PathVariable UUID id, @Valid @RequestBody TimelineItemSaveRequest request) {
    return timelineService.updateItem(id, request);
  }

  @DeleteMapping("/items/{id}")
  @ResponseStatus(HttpStatus.NO_CONTENT)
  public void deleteItem(@PathVariable UUID id) {
    timelineService.deleteItem(id);
  }

  @PutMapping("/items/order")
  @ResponseStatus(HttpStatus.NO_CONTENT)
  public void updateOrder(@Valid @RequestBody OrderUpdateRequest request) {
    timelineService.updateOrder(request.ids());
  }
}
