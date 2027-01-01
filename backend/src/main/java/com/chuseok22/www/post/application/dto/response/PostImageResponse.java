package com.chuseok22.www.post.application.dto.response;

import java.util.UUID;

// 본문의 media:<storedFileId>를 url로 바꿀 때도 쓴다
public record PostImageResponse(UUID storedFileId, String url, Integer width, Integer height) {
}
