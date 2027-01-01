package com.chuseok22.www.background.application.controller;

import com.chuseok22.www.background.application.dto.request.QualificationSaveRequest;
import com.chuseok22.www.background.application.dto.response.QualificationResponse;
import com.chuseok22.www.background.application.service.QualificationService;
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
@RequestMapping("/api/admin/background/qualifications")
@RequiredArgsConstructor
public class QualificationAdminController {

  private final QualificationService qualificationService;

  @PostMapping
  @ResponseStatus(HttpStatus.CREATED)
  public QualificationResponse createQualification(@Valid @RequestBody QualificationSaveRequest request) {
    return qualificationService.createQualification(request);
  }

  @PutMapping("/{id}")
  public QualificationResponse updateQualification(@PathVariable UUID id, @Valid @RequestBody QualificationSaveRequest request) {
    return qualificationService.updateQualification(id, request);
  }

  @DeleteMapping("/{id}")
  @ResponseStatus(HttpStatus.NO_CONTENT)
  public void deleteQualification(@PathVariable UUID id) {
    qualificationService.deleteQualification(id);
  }

  @PutMapping("/order")
  @ResponseStatus(HttpStatus.NO_CONTENT)
  public void updateOrder(@Valid @RequestBody OrderUpdateRequest request) {
    qualificationService.updateOrder(request.ids());
  }
}
