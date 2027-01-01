package com.chuseok22.www.career.application.controller;

import com.chuseok22.www.career.application.dto.request.CareerSaveRequest;
import com.chuseok22.www.career.application.dto.response.CareerResponse;
import com.chuseok22.www.career.application.service.CareerService;
import com.chuseok22.www.common.application.dto.request.OrderUpdateRequest;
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
@RequestMapping("/api/admin/careers")
@RequiredArgsConstructor
public class CareerAdminController {

  private final CareerService careerService;

  @PostMapping
  @ResponseStatus(HttpStatus.CREATED)
  public CareerResponse createCareer(@Valid @RequestBody CareerSaveRequest request) {
    return careerService.createCareer(request);
  }

  @PutMapping("/{id}")
  public CareerResponse updateCareer(@PathVariable UUID id, @Valid @RequestBody CareerSaveRequest request) {
    return careerService.updateCareer(id, request);
  }

  @DeleteMapping("/{id}")
  @ResponseStatus(HttpStatus.NO_CONTENT)
  public void deleteCareer(@PathVariable UUID id) {
    careerService.deleteCareer(id);
  }

  @PutMapping("/order")
  @ResponseStatus(HttpStatus.NO_CONTENT)
  public void updateOrder(@Valid @RequestBody OrderUpdateRequest request) {
    careerService.updateOrder(request.ids());
  }
}
