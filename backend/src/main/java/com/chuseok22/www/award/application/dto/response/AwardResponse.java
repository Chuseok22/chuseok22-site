package com.chuseok22.www.award.application.dto.response;

import com.chuseok22.www.award.infrastructure.entity.Award;
import java.util.UUID;

public record AwardResponse(UUID id, String title, String description, String source, String date) {

  public static AwardResponse from(Award award) {
    return new AwardResponse(
        award.getId(), award.getTitle(), award.getDescription(), award.getSource(), award.getDate());
  }
}
