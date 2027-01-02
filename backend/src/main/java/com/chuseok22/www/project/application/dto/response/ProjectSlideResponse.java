package com.chuseok22.www.project.application.dto.response;

import java.util.UUID;

// 화면 캡처는 저장할 때마다 새로 만들어져 id가 바뀌므로 내려 주지 않는다
public record ProjectSlideResponse(
    String caption,
    String alt,
    String imageUrl,
    Integer width,
    Integer height,
    // 편집 화면이 저장할 때 그대로 돌려보내야 이미지가 유지된다
    UUID storedFileId
) {
}
