package com.chuseok22.www.timeline.infrastructure.entity;

import com.chuseok22.www.common.infrastructure.persistence.SortableEntity;
import com.chuseok22.www.timeline.core.constant.TimelineCategory;
import com.chuseok22.www.timeline.core.constant.TimelineTier;
import com.chuseok22.www.timeline.core.type.TimelineMonth;
import jakarta.persistence.AttributeOverride;
import jakarta.persistence.Column;
import jakarta.persistence.Embedded;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Table;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Entity
@Table(name = "timeline_item")
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class TimelineItem extends SortableEntity {

  @Column(nullable = false, length = 100)
  private String label;

  @Enumerated(EnumType.STRING)
  @Column(nullable = false, length = 16)
  private TimelineCategory category;

  @Embedded
  @AttributeOverride(name = "year", column = @Column(name = "start_year", nullable = false))
  @AttributeOverride(name = "month", column = @Column(name = "start_month", nullable = false))
  private TimelineMonth start;

  // 진행 중이면 null이다
  @Embedded
  @AttributeOverride(name = "year", column = @Column(name = "end_year"))
  @AttributeOverride(name = "month", column = @Column(name = "end_month"))
  private TimelineMonth end;

  @Enumerated(EnumType.STRING)
  @Column(nullable = false, length = 16)
  private TimelineTier tier;

  @Column(nullable = false, length = 100)
  private String periodLabel;

  @Builder
  private TimelineItem(int sortOrder, String label, TimelineCategory category, TimelineMonth start, TimelineMonth end,
      TimelineTier tier, String periodLabel) {
    super(sortOrder);
    this.label = label;
    this.category = category;
    this.start = start;
    this.end = end;
    this.tier = tier;
    this.periodLabel = periodLabel;
  }

  public void update(String label, TimelineCategory category, TimelineMonth start, TimelineMonth end,
      TimelineTier tier, String periodLabel) {
    this.label = label;
    this.category = category;
    this.start = start;
    this.end = end;
    this.tier = tier;
    this.periodLabel = periodLabel;
  }
}
