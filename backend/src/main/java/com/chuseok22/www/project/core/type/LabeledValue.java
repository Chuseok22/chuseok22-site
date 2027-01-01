package com.chuseok22.www.project.core.type;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

// 사실과 요약 패널의 한 줄. 프로젝트의 jsonb에 이 모양 그대로 저장한다
public record LabeledValue(
    @NotBlank(message = "항목의 이름을 입력해 주세요")
    @Size(max = 100, message = "항목의 이름은 100자 이하로 입력해 주세요")
    String label,

    @NotBlank(message = "항목의 내용을 입력해 주세요")
    @Size(max = 300, message = "항목의 내용은 300자 이하로 입력해 주세요")
    String value
) {
}
