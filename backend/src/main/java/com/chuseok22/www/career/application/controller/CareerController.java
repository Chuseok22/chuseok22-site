package com.chuseok22.www.career.application.controller;

import com.chuseok22.www.career.application.dto.response.CareerResponse;
import com.chuseok22.www.career.application.service.CareerService;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/careers")
@RequiredArgsConstructor
public class CareerController {

  private final CareerService careerService;

  @GetMapping
  public List<CareerResponse> getCareers() {
    return careerService.getCareers();
  }
}
