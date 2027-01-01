package com.chuseok22.www.common.infrastructure.persistence;

import jakarta.persistence.Column;
import jakarta.persistence.MappedSuperclass;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

// 관리자가 순서를 정하는 목록의 항목
@Getter
@MappedSuperclass
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor(access = AccessLevel.PROTECTED)
public abstract class SortableEntity extends BaseEntity {

  @Column(nullable = false)
  private int sortOrder;

  public void changeSortOrder(int sortOrder) {
    this.sortOrder = sortOrder;
  }
}
