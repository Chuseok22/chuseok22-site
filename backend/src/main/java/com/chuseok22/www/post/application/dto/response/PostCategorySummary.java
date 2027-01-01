package com.chuseok22.www.post.application.dto.response;

import com.chuseok22.www.post.infrastructure.entity.PostCategory;
import java.util.UUID;

public record PostCategorySummary(UUID id, String name, String slug) {

  public static PostCategorySummary from(PostCategory category) {
    return new PostCategorySummary(category.getId(), category.getName(), category.getSlug());
  }
}
