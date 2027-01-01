package com.chuseok22.www.award.application.controller;

import com.chuseok22.www.award.application.dto.response.AwardYearResponse;
import com.chuseok22.www.award.application.service.AwardService;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/awards")
@RequiredArgsConstructor
public class AwardController {

  private final AwardService awardService;

  @GetMapping
  public List<AwardYearResponse> getAwards() {
    return awardService.getAwards();
  }
}
