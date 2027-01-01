package com.chuseok22.www.award.application.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record AwardSaveRequest(
    @NotNull(message = "연도를 입력해 주세요")
    @Pattern(regexp = "\\d{4}(—\\d{2})?", message = "연도는 2026 또는 2022—23 형식으로 입력해 주세요")
    String year,

    @NotBlank(message = "제목을 입력해 주세요")
    @Size(max = 100, message = "제목은 100자 이하로 입력해 주세요")
    String title,

    @NotBlank(message = "설명을 입력해 주세요")
    @Size(max = 300, message = "설명은 300자 이하로 입력해 주세요")
    String description,

    @NotBlank(message = "수여 기관을 입력해 주세요")
    @Size(max = 100, message = "수여 기관은 100자 이하로 입력해 주세요")
    String source,

    @NotNull(message = "날짜를 입력해 주세요")
    @Pattern(
        regexp = "\\d{4}\\.(0[1-9]|1[0-2])( — \\d{4}\\.(0[1-9]|1[0-2]))?",
        message = "날짜는 2026.11 또는 2022.03 — 2023.06 형식으로 입력해 주세요")
    String date
) {
}
