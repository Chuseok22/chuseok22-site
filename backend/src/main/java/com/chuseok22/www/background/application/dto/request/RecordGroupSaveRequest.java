package com.chuseok22.www.background.application.dto.request;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.util.List;

public record RecordGroupSaveRequest(
    @NotBlank(message = "묶음 제목을 입력해 주세요")
    @Size(max = 100, message = "묶음 제목은 100자 이하로 입력해 주세요")
    String title,

    @NotEmpty(message = "항목을 하나 이상 입력해 주세요")
    List<@NotNull(message = "항목을 입력해 주세요") @Valid RecordRowRequest> rows
) {
}
