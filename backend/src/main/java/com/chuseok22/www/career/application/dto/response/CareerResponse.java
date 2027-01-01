package com.chuseok22.www.career.application.dto.response;

import com.chuseok22.www.career.infrastructure.entity.Career;
import java.util.List;
import java.util.UUID;

public record CareerResponse(
    UUID id,
    String organization,
    String role,
    String employer,
    String period,
    List<CareerFeatureResponse> features
) {

  public static CareerResponse from(Career career) {
    return new CareerResponse(
        career.getId(),
        career.getOrganization(),
        career.getRole(),
        career.getEmployer(),
        career.getPeriod(),
        career.getFeatures().stream().map(CareerFeatureResponse::from).toList());
  }
}
