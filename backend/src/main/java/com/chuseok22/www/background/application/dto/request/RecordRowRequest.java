package com.chuseok22.www.background.application.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record RecordRowRequest(
    @NotBlank(message = "기간을 입력해 주세요")
    @Size(max = 50, message = "기간은 50자 이하로 입력해 주세요")
    String period,

    @NotBlank(message = "제목을 입력해 주세요")
    @Size(max = 200, message = "제목은 200자 이하로 입력해 주세요")
    String title,

    @Size(max = 500, message = "설명은 500자 이하로 입력해 주세요")
    String description
) {
}
