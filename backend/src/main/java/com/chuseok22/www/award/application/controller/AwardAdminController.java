package com.chuseok22.www.award.application.controller;

import com.chuseok22.www.award.application.dto.request.AwardSaveRequest;
import com.chuseok22.www.award.application.dto.response.AwardResponse;
import com.chuseok22.www.award.application.service.AwardService;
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
@RequestMapping("/api/admin/awards")
@RequiredArgsConstructor
public class AwardAdminController {

  private final AwardService awardService;

  @PostMapping
  @ResponseStatus(HttpStatus.CREATED)
  public AwardResponse createAward(@Valid @RequestBody AwardSaveRequest request) {
    return awardService.createAward(request);
  }

  @PutMapping("/{id}")
  public AwardResponse updateAward(@PathVariable UUID id, @Valid @RequestBody AwardSaveRequest request) {
    return awardService.updateAward(id, request);
  }

  @DeleteMapping("/{id}")
  @ResponseStatus(HttpStatus.NO_CONTENT)
  public void deleteAward(@PathVariable UUID id) {
    awardService.deleteAward(id);
  }

  @PutMapping("/order")
  @ResponseStatus(HttpStatus.NO_CONTENT)
  public void updateOrder(@Valid @RequestBody OrderUpdateRequest request) {
    awardService.updateOrder(request.ids());
  }
}
