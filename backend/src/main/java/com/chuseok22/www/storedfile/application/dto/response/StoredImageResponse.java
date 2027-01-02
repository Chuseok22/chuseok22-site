package com.chuseok22.www.storedfile.application.dto.response;

import java.util.UUID;

// 화면에 보일 이미지 하나. 본문의 media:<storedFileId>를 url로 바꿀 때도 쓴다
public record StoredImageResponse(UUID storedFileId, String url, Integer width, Integer height) {
}
