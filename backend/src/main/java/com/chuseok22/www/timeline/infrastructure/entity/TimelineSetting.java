package com.chuseok22.www.timeline.infrastructure.entity;

import com.chuseok22.www.common.infrastructure.persistence.BaseEntity;
import com.chuseok22.www.timeline.core.type.TimelineMonth;
import jakarta.persistence.AttributeOverride;
import jakarta.persistence.Column;
import jakarta.persistence.Embedded;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@Entity
@Table(name = "timeline_setting")
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor(access = AccessLevel.PRIVATE)
public class TimelineSetting extends BaseEntity {

  @Embedded
  @AttributeOverride(name = "year", column = @Column(name = "as_of_year", nullable = false))
  @AttributeOverride(name = "month", column = @Column(name = "as_of_month", nullable = false))
  private TimelineMonth asOf;

  public void update(TimelineMonth asOf) {
    this.asOf = asOf;
  }
}
