package com.chuseok22.www.post.core.type;

import com.chuseok22.www.post.core.constant.PostThumbnailTone;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

// 대표 이미지 대신 글자로 그리는 썸네일. 글의 jsonb에 이 모양 그대로 저장한다
public record PostThumbnail(
    @NotBlank(message = "썸네일의 제목을 입력해 주세요")
    @Size(max = 50, message = "썸네일의 제목은 50자 이하로 입력해 주세요")
    String heading,

    @NotNull(message = "썸네일의 설명이 필요합니다")
    @Size(max = 200, message = "썸네일의 설명은 200자 이하로 입력해 주세요")
    String detail,

    @NotNull(message = "썸네일의 색을 선택해 주세요")
    PostThumbnailTone tone
) {
}
