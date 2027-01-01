package com.chuseok22.www.project.application.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.util.UUID;

public record ProjectSlideRequest(
    @NotBlank(message = "화면 캡처의 설명을 입력해 주세요")
    @Size(max = 200, message = "화면 캡처의 설명은 200자 이하로 입력해 주세요")
    String caption,

    @NotBlank(message = "화면 캡처의 대체 텍스트를 입력해 주세요")
    @Size(max = 300, message = "화면 캡처의 대체 텍스트는 300자 이하로 입력해 주세요")
    String alt,

    // 비우면 이미지 없이 자리만 둔다
    UUID storedFileId
) {
}
