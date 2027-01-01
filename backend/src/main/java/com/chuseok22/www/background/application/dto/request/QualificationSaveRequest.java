package com.chuseok22.www.background.application.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record QualificationSaveRequest(
    @NotBlank(message = "자격 이름을 입력해 주세요")
    @Size(max = 100, message = "자격 이름은 100자 이하로 입력해 주세요")
    String name,

    @NotBlank(message = "설명을 입력해 주세요")
    @Size(max = 200, message = "설명은 200자 이하로 입력해 주세요")
    String description,

    @NotBlank(message = "발급 기관을 입력해 주세요")
    @Size(max = 100, message = "발급 기관은 100자 이하로 입력해 주세요")
    String issuer,

    @NotBlank(message = "취득일을 입력해 주세요")
    @Size(max = 50, message = "취득일은 50자 이하로 입력해 주세요")
    String date
) {
}
