package com.chuseok22.www.storedfile.application.dto.response;

import java.time.Instant;
import java.util.UUID;

public record StoredFileResponse(
    UUID id,
    // 비공개 파일은 null이다
    String url,
    String originalFilename,
    String contentType,
    long sizeBytes,
    Integer width,
    Integer height,
    Instant createdAt
) {
}
