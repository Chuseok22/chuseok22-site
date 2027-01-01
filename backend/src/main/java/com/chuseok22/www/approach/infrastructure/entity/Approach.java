package com.chuseok22.www.approach.infrastructure.entity;

import com.chuseok22.www.common.core.type.RichText;
import com.chuseok22.www.common.infrastructure.persistence.SortableEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

@Getter
@Entity
@Table(name = "approach")
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Approach extends SortableEntity {

  @Column(nullable = false, length = 100)
  private String title;

  @JdbcTypeCode(SqlTypes.JSON)
  @Column(nullable = false)
  private RichText body;

  @Builder
  private Approach(int sortOrder, String title, RichText body) {
    super(sortOrder);
    this.title = title;
    this.body = body;
  }

  public void update(String title, RichText body) {
    this.title = title;
    this.body = body;
  }
}
