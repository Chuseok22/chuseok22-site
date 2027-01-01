package com.chuseok22.www.background.application.dto.response;

import com.chuseok22.www.background.infrastructure.entity.RecordGroup;
import java.util.List;
import java.util.UUID;

public record RecordGroupResponse(UUID id, String title, List<RecordRowResponse> rows) {

  public static RecordGroupResponse from(RecordGroup group) {
    return new RecordGroupResponse(
        group.getId(), group.getTitle(), group.getRows().stream().map(RecordRowResponse::from).toList());
  }
}
