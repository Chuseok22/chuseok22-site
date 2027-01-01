package com.chuseok22.www.career.core.type;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

// 한 일의 jsonb 배열에 이 모양 그대로 저장한다
public record CareerStat(
    @NotBlank(message = "숫자를 입력해 주세요")
    @Size(max = 50, message = "숫자는 50자 이하로 입력해 주세요")
    String value,

    @NotBlank(message = "숫자의 이름을 입력해 주세요")
    @Size(max = 100, message = "숫자의 이름은 100자 이하로 입력해 주세요")
    String label
) {
}
