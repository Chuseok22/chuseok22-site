package com.chuseok22.www.background.application.dto.response;

import com.chuseok22.www.background.infrastructure.entity.RecordRow;
import com.fasterxml.jackson.annotation.JsonInclude;

// 줄은 저장할 때마다 새로 만들어져 id가 바뀌므로 내려 주지 않는다
public record RecordRowResponse(
    String period,
    String title,
    @JsonInclude(JsonInclude.Include.NON_NULL) String description
) {

  public static RecordRowResponse from(RecordRow row) {
    return new RecordRowResponse(row.getPeriod(), row.getTitle(), row.getDescription());
  }
}
