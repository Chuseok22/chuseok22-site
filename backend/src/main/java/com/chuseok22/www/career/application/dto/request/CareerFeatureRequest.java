package com.chuseok22.www.career.application.dto.request;

import com.chuseok22.www.career.core.type.CareerStat;
import com.chuseok22.www.common.core.type.AccordionRow;
import com.chuseok22.www.common.core.type.RichText;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.util.List;

public record CareerFeatureRequest(
    @NotBlank(message = "한 일의 제목을 입력해 주세요")
    @Size(max = 200, message = "한 일의 제목은 200자 이하로 입력해 주세요")
    String title,

    @NotNull(message = "본문을 입력해 주세요")
    @Valid
    RichText body,

    @Size(max = 100, message = "숫자 묶음의 제목은 100자 이하로 입력해 주세요")
    String statsTitle,

    List<@NotNull(message = "숫자를 입력해 주세요") @Valid CareerStat> stats,

    @NotNull(message = "펼침 항목 목록이 필요합니다")
    List<@NotNull(message = "펼침 항목을 입력해 주세요") @Valid AccordionRow> rows
) {
}
