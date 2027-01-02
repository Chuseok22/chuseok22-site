package com.chuseok22.www.post.application.dto.request;

import com.chuseok22.www.common.core.constant.SlugPattern;
import com.chuseok22.www.post.core.type.PostThumbnail;
import jakarta.validation.Valid;
import jakarta.validation.constraints.AssertTrue;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import java.time.Instant;
import java.util.List;
import java.util.UUID;

public record PostSaveRequest(
    @NotNull(message = SlugPattern.MESSAGE)
    @Pattern(regexp = SlugPattern.REGEXP, message = SlugPattern.MESSAGE)
    @Size(max = SlugPattern.MAX_LENGTH, message = SlugPattern.LENGTH_MESSAGE)
    String slug,

    @NotBlank(message = "제목을 입력해 주세요")
    @Size(max = 200, message = "제목은 200자 이하로 입력해 주세요")
    String title,

    // 요약과 본문은 초안일 때만 비워 둘 수 있다
    @NotNull(message = "요약이 필요합니다")
    @Size(max = 300, message = "요약은 300자 이하로 입력해 주세요")
    String summary,

    @NotNull(message = "본문이 필요합니다")
    String content,

    @NotNull(message = "분류를 선택해 주세요")
    UUID categoryId,

    @NotNull(message = "태그 목록이 필요합니다")
    @Size(max = 20, message = "태그는 20개까지 넣을 수 있습니다")
    List<@NotBlank(message = "태그를 입력해 주세요")
        @Size(max = 50, message = "태그는 50자 이하로 입력해 주세요") String> tags,

    @NotNull(message = "공개 여부를 선택해 주세요")
    Boolean published,

    // 비우면 처음 공개할 때 채우고 이후 유지한다
    Instant publishedAt,

    // 비우면 대표 이미지가 없다
    UUID coverImageId,

    // 비우면 글자 썸네일이 없다
    @Valid
    PostThumbnail thumbnail
) {

  @AssertTrue(message = "공개하려면 요약과 본문을 입력해 주세요")
  public boolean isReadyToPublish() {
    return !Boolean.TRUE.equals(published)
        || summary == null || content == null
        || !summary.isBlank() && !content.isBlank();
  }
}
