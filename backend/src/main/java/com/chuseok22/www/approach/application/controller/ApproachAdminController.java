package com.chuseok22.www.approach.application.controller;

import com.chuseok22.www.approach.application.dto.request.ApproachSaveRequest;
import com.chuseok22.www.approach.application.dto.response.ApproachResponse;
import com.chuseok22.www.approach.application.service.ApproachService;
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
@RequestMapping("/api/admin/approaches")
@RequiredArgsConstructor
public class ApproachAdminController {

  private final ApproachService approachService;

  @PostMapping
  @ResponseStatus(HttpStatus.CREATED)
  public ApproachResponse createApproach(@Valid @RequestBody ApproachSaveRequest request) {
    return approachService.createApproach(request);
  }

  @PutMapping("/{id}")
  public ApproachResponse updateApproach(@PathVariable UUID id, @Valid @RequestBody ApproachSaveRequest request) {
    return approachService.updateApproach(id, request);
  }

  @DeleteMapping("/{id}")
  @ResponseStatus(HttpStatus.NO_CONTENT)
  public void deleteApproach(@PathVariable UUID id) {
    approachService.deleteApproach(id);
  }

  @PutMapping("/order")
  @ResponseStatus(HttpStatus.NO_CONTENT)
  public void updateOrder(@Valid @RequestBody OrderUpdateRequest request) {
    approachService.updateOrder(request.ids());
  }
}
