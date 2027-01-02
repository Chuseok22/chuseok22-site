package com.chuseok22.www.career.core.type;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

// 이름, 짧은 요약, 내용으로 이루어진 한 줄. 부모의 jsonb 배열에 이 모양 그대로 저장한다
public record DetailRow(
    @NotBlank(message = "세부 항목의 이름을 입력해 주세요")
    @Size(max = 100, message = "세부 항목의 이름은 100자 이하로 입력해 주세요")
    String label,

    @NotBlank(message = "세부 항목의 요약을 입력해 주세요")
    @Size(max = 300, message = "세부 항목의 요약은 300자 이하로 입력해 주세요")
    String summary,

    @NotBlank(message = "세부 항목의 내용을 입력해 주세요")
    @Size(max = 2000, message = "세부 항목의 내용은 2000자 이하로 입력해 주세요")
    String body
) {
}
