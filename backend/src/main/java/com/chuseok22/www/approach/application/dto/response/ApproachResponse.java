package com.chuseok22.www.approach.application.dto.response;

import com.chuseok22.www.approach.infrastructure.entity.Approach;
import com.chuseok22.www.common.core.type.RichText;
import java.util.UUID;

public record ApproachResponse(UUID id, String title, RichText body) {

  public static ApproachResponse from(Approach approach) {
    return new ApproachResponse(approach.getId(), approach.getTitle(), approach.getBody());
  }
}
