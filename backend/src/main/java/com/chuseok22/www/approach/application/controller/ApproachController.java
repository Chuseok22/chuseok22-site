package com.chuseok22.www.approach.application.controller;

import com.chuseok22.www.approach.application.dto.response.ApproachResponse;
import com.chuseok22.www.approach.application.service.ApproachService;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/approaches")
@RequiredArgsConstructor
public class ApproachController {

  private final ApproachService approachService;

  @GetMapping
  public List<ApproachResponse> getApproaches() {
    return approachService.getApproaches();
  }
}
