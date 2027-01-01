package com.chuseok22.www.background.application.controller;

import com.chuseok22.www.background.application.dto.response.BackgroundResponse;
import com.chuseok22.www.background.application.service.QualificationService;
import com.chuseok22.www.background.application.service.RecordGroupService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/background")
@RequiredArgsConstructor
public class BackgroundController {

  private final RecordGroupService recordGroupService;
  private final QualificationService qualificationService;

  @GetMapping
  public BackgroundResponse getBackground() {
    return new BackgroundResponse(recordGroupService.getGroups(), qualificationService.getQualifications());
  }
}
