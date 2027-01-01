package com.chuseok22.www.project.core.type;

import com.chuseok22.www.common.core.type.AccordionRow;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.util.List;

public record DetailGroup(
    @NotBlank(message = "상세 묶음의 제목을 입력해 주세요")
    @Size(max = 100, message = "상세 묶음의 제목은 100자 이하로 입력해 주세요")
    String title,

    @NotEmpty(message = "상세 묶음에 펼침 항목을 하나 이상 입력해 주세요")
    List<@NotNull(message = "펼침 항목을 입력해 주세요") @Valid AccordionRow> rows
) {
}
