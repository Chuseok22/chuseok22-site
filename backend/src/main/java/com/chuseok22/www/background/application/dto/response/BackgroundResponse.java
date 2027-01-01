package com.chuseok22.www.background.application.dto.response;

import java.util.List;

public record BackgroundResponse(List<RecordGroupResponse> groups, List<QualificationResponse> qualifications) {
}
