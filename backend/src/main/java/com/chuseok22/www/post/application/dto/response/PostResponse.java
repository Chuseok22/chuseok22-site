package com.chuseok22.www.post.application.dto.response;

import com.chuseok22.www.post.core.constant.PostStatus;
import com.chuseok22.www.post.core.type.PostThumbnail;
import com.chuseok22.www.storedfile.application.dto.response.StoredImageResponse;
import java.time.Instant;
import java.util.List;
import java.util.UUID;

public record PostResponse(
    UUID id,
    String slug,
    String title,
    String summary,
    String content,
    PostCategorySummary category,
    List<String> tags,
    PostStatus status,
    // 공개한 적도, 날짜를 정한 적도 없는 초안은 null이다
    Instant publishedAt,
    Instant updatedAt,
    StoredImageResponse coverImage,
    PostThumbnail thumbnail,
    // 본문이 media:<파일 id>로 가리키는 이미지
    List<StoredImageResponse> contentImages
) {
}
