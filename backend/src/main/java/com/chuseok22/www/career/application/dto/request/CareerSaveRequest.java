package com.chuseok22.www.career.application.dto.request;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.util.List;

public record CareerSaveRequest(
    @NotBlank(message = "기관 이름을 입력해 주세요")
    @Size(max = 100, message = "기관 이름은 100자 이하로 입력해 주세요")
    String organization,

    @NotBlank(message = "역할을 입력해 주세요")
    @Size(max = 100, message = "역할은 100자 이하로 입력해 주세요")
    String role,

    @NotBlank(message = "소속을 입력해 주세요")
    @Size(max = 100, message = "소속은 100자 이하로 입력해 주세요")
    String employer,

    @NotBlank(message = "기간을 입력해 주세요")
    @Size(max = 50, message = "기간은 50자 이하로 입력해 주세요")
    String period,

    @NotNull(message = "한 일 목록이 필요합니다")
    List<@NotNull(message = "한 일을 입력해 주세요") @Valid CareerFeatureRequest> features
) {
}
