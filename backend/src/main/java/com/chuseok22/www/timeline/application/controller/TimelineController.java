package com.chuseok22.www.timeline.application.controller;

import com.chuseok22.www.timeline.application.dto.response.TimelineResponse;
import com.chuseok22.www.timeline.application.service.TimelineService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/timeline")
@RequiredArgsConstructor
public class TimelineController {

  private final TimelineService timelineService;

  @GetMapping
  public TimelineResponse getTimeline() {
    return timelineService.getTimeline();
  }
}
