package com.chuseok22.www.post.application.dto.request;

import com.chuseok22.www.common.core.constant.SlugPattern;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record PostCategorySaveRequest(
    @NotBlank(message = "분류 이름을 입력해 주세요")
    @Size(max = 50, message = "분류 이름은 50자 이하로 입력해 주세요")
    String name,

    @NotNull(message = SlugPattern.MESSAGE)
    @Pattern(regexp = SlugPattern.REGEXP, message = SlugPattern.MESSAGE)
    @Size(max = SlugPattern.MAX_LENGTH, message = SlugPattern.LENGTH_MESSAGE)
    String slug
) {
}
