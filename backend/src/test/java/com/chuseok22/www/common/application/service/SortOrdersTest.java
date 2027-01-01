package com.chuseok22.www.common.application.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import com.chuseok22.www.common.application.exception.CustomException;
import com.chuseok22.www.common.application.exception.ErrorCode;
import com.chuseok22.www.common.infrastructure.persistence.SortableEntity;
import java.util.Arrays;
import java.util.List;
import java.util.UUID;
import org.junit.jupiter.api.Test;
import org.springframework.test.util.ReflectionTestUtils;

class SortOrdersTest {

  private final Item first = new Item(0);
  private final Item second = new Item(1);
  private final List<Item> items = List.of(first, second);

  @Test
  void next_followsLargestOrder() {
    assertThat(SortOrders.next(List.of())).isZero();
    assertThat(SortOrders.next(List.of(new Item(4), new Item(2)))).isEqualTo(5);
  }

  @Test
  void apply_assignsOrderOfIds() {
    SortOrders.apply(items, List.of(second.getId(), first.getId()));

    assertThat(second.getSortOrder()).isZero();
    assertThat(first.getSortOrder()).isEqualTo(1);
  }

  @Test
  void apply_rejectsListThatDiffersFromItems() {
    assertRejected(List.of(first.getId()));
    assertRejected(List.of(first.getId(), UUID.randomUUID()));
    assertRejected(List.of(first.getId(), first.getId()));
    assertRejected(List.of(first.getId(), second.getId(), second.getId()));
    assertRejected(Arrays.asList(first.getId(), null));
  }

  private void assertRejected(List<UUID> ids) {
    assertThatThrownBy(() -> SortOrders.apply(items, ids))
        .isInstanceOfSatisfying(CustomException.class,
            exception -> assertThat(exception.getErrorCode()).isEqualTo(ErrorCode.INVALID_ORDER));
  }

  private static class Item extends SortableEntity {

    Item(int sortOrder) {
      super(sortOrder);
      ReflectionTestUtils.setField(this, "id", UUID.randomUUID());
    }
  }
}
