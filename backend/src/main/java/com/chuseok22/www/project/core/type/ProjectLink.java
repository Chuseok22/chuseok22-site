package com.chuseok22.www.project.core.type;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record ProjectLink(
    @NotBlank(message = "링크의 이름을 입력해 주세요")
    @Size(max = 100, message = "링크의 이름은 100자 이하로 입력해 주세요")
    String label,

    // 공개 화면의 href에 그대로 들어가므로 javascript: 같은 주소를 막는다
    @NotNull(message = "링크의 주소를 입력해 주세요")
    @Size(max = 500, message = "링크의 주소는 500자 이하로 입력해 주세요")
    @Pattern(regexp = "https?://[^\\s/?#]\\S*", message = "링크는 http:// 또는 https://로 시작하는 주소만 쓸 수 있습니다")
    String href
) {
}
