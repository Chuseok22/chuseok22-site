package com.chuseok22.www.post.application.dto.request;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

/** 글 목록에서 거를 수 있는 것은 여기에 있는 항목뿐이다. 정렬은 최신순으로 고정한다. */
public record PostSearchRequest(
    // DB가 널 문자를 받지 못해 걸러 내지 않으면 서버 오류가 된다
    @Pattern(regexp = NO_NULL_CHARACTER, message = INVALID_CONDITION)
    @Size(max = 100, message = INVALID_CONDITION)
    String category,

    @Pattern(regexp = NO_NULL_CHARACTER, message = INVALID_CONDITION)
    @Size(max = 100, message = INVALID_CONDITION)
    String tag,

    @Pattern(regexp = NO_NULL_CHARACTER, message = INVALID_CONDITION)
    @Size(max = 100, message = "검색어는 100자 이하로 입력해 주세요")
    String keyword,

    @Min(value = 1, message = INVALID_PAGE)
    @Max(value = 10_000, message = INVALID_PAGE)
    Integer page,

    @Min(value = 1, message = INVALID_SIZE)
    @Max(value = 50, message = INVALID_SIZE)
    Integer size
) {

  private static final String NO_NULL_CHARACTER = "[^\\x00]*";
  private static final String INVALID_CONDITION = "검색 조건이 올바르지 않습니다";
  private static final String INVALID_PAGE = "페이지는 1부터 10000 사이로 입력해 주세요";
  private static final String INVALID_SIZE = "한 페이지의 글은 1개부터 50개까지 정할 수 있습니다";
  private static final int DEFAULT_SIZE = 10;

  public PostSearchRequest {
    page = page == null ? 1 : page;
    size = size == null ? DEFAULT_SIZE : size;
  }
}
