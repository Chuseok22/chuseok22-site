package com.chuseok22.www.career.infrastructure.entity;

import com.chuseok22.www.career.core.type.CareerStat;
import com.chuseok22.www.common.core.type.AccordionRow;
import com.chuseok22.www.common.core.type.RichText;
import com.chuseok22.www.common.infrastructure.persistence.SortableEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import java.util.List;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

@Getter
@Entity
@Table(name = "career_feature")
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class CareerFeature extends SortableEntity {

  @Column(nullable = false, length = 200)
  private String title;

  @JdbcTypeCode(SqlTypes.JSON)
  @Column(nullable = false)
  private RichText body;

  @Column(length = 100)
  private String statsTitle;

  @JdbcTypeCode(SqlTypes.JSON)
  @Column(nullable = false)
  private List<CareerStat> stats;

  @JdbcTypeCode(SqlTypes.JSON)
  @Column(nullable = false)
  private List<AccordionRow> accordionRows;

  @Builder
  private CareerFeature(
      int sortOrder,
      String title,
      RichText body,
      String statsTitle,
      List<CareerStat> stats,
      List<AccordionRow> accordionRows) {
    super(sortOrder);
    this.title = title;
    this.body = body;
    this.statsTitle = statsTitle;
    this.stats = stats;
    this.accordionRows = accordionRows;
  }
}
