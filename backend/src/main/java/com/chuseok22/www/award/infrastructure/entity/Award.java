package com.chuseok22.www.award.infrastructure.entity;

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
@Table(name = "award")
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Award extends SortableEntity {

  // year와 date는 SQL 키워드와 겹쳐 컬럼 이름을 따로 둔다
  @Column(name = "year_label", nullable = false, length = 7)
  private String year;

  @Column(nullable = false, length = 100)
  private String title;

  @Column(nullable = false, length = 300)
  private String description;

  @Column(nullable = false, length = 100)
  private String source;

  @Column(name = "date_label", nullable = false, length = 17)
  private String date;

  @Builder
  private Award(int sortOrder, String year, String title, String description, String source, String date) {
    super(sortOrder);
    this.year = year;
    this.title = title;
    this.description = description;
    this.source = source;
    this.date = date;
  }

  public void update(String year, String title, String description, String source, String date) {
    this.year = year;
    this.title = title;
    this.description = description;
    this.source = source;
    this.date = date;
  }
}
