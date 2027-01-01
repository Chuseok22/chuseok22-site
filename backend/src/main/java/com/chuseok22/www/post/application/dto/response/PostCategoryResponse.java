package com.chuseok22.www.post.application.dto.response;

import com.chuseok22.www.post.infrastructure.entity.PostCategory;
import java.util.UUID;

// 공개 응답의 postCount는 공개된 글만, 관리자 응답은 초안과 예약까지 센다
public record PostCategoryResponse(UUID id, String name, String slug, long postCount) {

  public static PostCategoryResponse of(PostCategory category, long postCount) {
    return new PostCategoryResponse(category.getId(), category.getName(), category.getSlug(), postCount);
  }
}
