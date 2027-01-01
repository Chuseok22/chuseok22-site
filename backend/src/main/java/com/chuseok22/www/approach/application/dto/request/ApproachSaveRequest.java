package com.chuseok22.www.approach.application.dto.request;

import com.chuseok22.www.common.core.type.RichText;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record ApproachSaveRequest(
    @NotBlank(message = "제목을 입력해 주세요")
    @Size(max = 100, message = "제목은 100자 이하로 입력해 주세요")
    String title,

    @NotNull(message = "본문을 입력해 주세요")
    @Valid
    RichText body
) {
}
