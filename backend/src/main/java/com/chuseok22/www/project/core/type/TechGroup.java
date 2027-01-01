package com.chuseok22.www.project.core.type;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Size;
import java.util.List;

public record TechGroup(
    @NotBlank(message = "기술 묶음의 이름을 입력해 주세요")
    @Size(max = 100, message = "기술 묶음의 이름은 100자 이하로 입력해 주세요")
    String label,

    @NotEmpty(message = "기술을 하나 이상 입력해 주세요")
    List<@NotBlank(message = "기술 이름을 입력해 주세요")
        @Size(max = 100, message = "기술 이름은 100자 이하로 입력해 주세요") String> items
) {
}
