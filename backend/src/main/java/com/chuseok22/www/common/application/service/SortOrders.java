package com.chuseok22.www.common.application.service;

import com.chuseok22.www.common.application.exception.CustomException;
import com.chuseok22.www.common.application.exception.ErrorCode;
import com.chuseok22.www.common.infrastructure.persistence.SortableEntity;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.UUID;
import java.util.stream.Collectors;
import lombok.AccessLevel;
import lombok.NoArgsConstructor;

@NoArgsConstructor(access = AccessLevel.PRIVATE)
public final class SortOrders {

  // 중간 항목을 지우면 개수와 마지막 순서가 달라지므로 가장 큰 값을 기준으로 한다
  public static int next(List<? extends SortableEntity> items) {
    return items.stream().mapToInt(SortableEntity::getSortOrder).max().orElse(-1) + 1;
  }

  public static void apply(List<? extends SortableEntity> items, List<UUID> orderedIds) {
    Set<UUID> itemIds = items.stream().map(SortableEntity::getId).collect(Collectors.toSet());
    // 개수까지 같아야 중복된 id가 걸러진다
    if (orderedIds.size() != items.size() || !itemIds.equals(new HashSet<>(orderedIds))) {
      throw new CustomException(ErrorCode.INVALID_ORDER);
    }
    items.forEach(item -> item.changeSortOrder(orderedIds.indexOf(item.getId())));
  }
}
