package com.chuseok22.www.background.application.dto.response;

import com.chuseok22.www.background.infrastructure.entity.Qualification;
import java.util.UUID;

public record QualificationResponse(UUID id, String name, String description, String issuer, String date) {

  public static QualificationResponse from(Qualification qualification) {
    return new QualificationResponse(
        qualification.getId(),
        qualification.getName(),
        qualification.getDescription(),
        qualification.getIssuer(),
        qualification.getDate());
  }
}
