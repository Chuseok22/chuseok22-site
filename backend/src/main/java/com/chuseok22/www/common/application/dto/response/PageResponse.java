package com.chuseok22.www.common.application.dto.response;

import java.util.List;
import java.util.function.Function;
import org.springframework.data.domain.Page;

// 페이지를 나누는 목록의 공통 응답. page는 요청과 같이 1부터 센다
public record PageResponse<T>(List<T> items, int page, int size, long totalItems, int totalPages) {

  public static <E, T> PageResponse<T> of(Page<E> page, Function<E, T> toItem) {
    return new PageResponse<>(
        page.getContent().stream().map(toItem).toList(),
        page.getNumber() + 1,
        page.getSize(),
        page.getTotalElements(),
        page.getTotalPages());
  }
}
