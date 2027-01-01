package com.chuseok22.www.common.core.type;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

// 접었다 펼치는 목록의 한 줄. 부모의 jsonb 배열에 이 모양 그대로 저장한다
public record AccordionRow(
    @NotBlank(message = "펼침 항목의 이름을 입력해 주세요")
    @Size(max = 100, message = "펼침 항목의 이름은 100자 이하로 입력해 주세요")
    String label,

    @NotBlank(message = "펼침 항목의 요약을 입력해 주세요")
    @Size(max = 300, message = "펼침 항목의 요약은 300자 이하로 입력해 주세요")
    String summary,

    @NotBlank(message = "펼침 항목의 내용을 입력해 주세요")
    @Size(max = 2000, message = "펼침 항목의 내용은 2000자 이하로 입력해 주세요")
    String body
) {
}
