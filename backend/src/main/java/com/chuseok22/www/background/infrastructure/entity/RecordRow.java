package com.chuseok22.www.background.infrastructure.entity;

import com.chuseok22.www.common.infrastructure.persistence.SortableEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Entity
@Table(name = "record_row")
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class RecordRow extends SortableEntity {

  @Column(nullable = false, length = 50)
  private String period;

  @Column(nullable = false, length = 200)
  private String title;

  @Column(length = 500)
  private String description;

  @Builder
  private RecordRow(int sortOrder, String period, String title, String description) {
    super(sortOrder);
    this.period = period;
    this.title = title;
    this.description = description;
  }
}
