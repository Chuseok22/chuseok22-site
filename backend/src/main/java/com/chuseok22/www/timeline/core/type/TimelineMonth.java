package com.chuseok22.www.timeline.core.type;

import jakarta.persistence.Embeddable;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import java.util.Comparator;

@Embeddable
public record TimelineMonth(
    @Min(value = 1900, message = "연도는 1900년부터 2100년 사이로 입력해 주세요")
    @Max(value = 2100, message = "연도는 1900년부터 2100년 사이로 입력해 주세요")
    int year,

    @Min(value = 1, message = "달은 1월부터 12월 사이로 입력해 주세요")
    @Max(value = 12, message = "달은 1월부터 12월 사이로 입력해 주세요")
    int month
) implements Comparable<TimelineMonth> {

  @Override
  public int compareTo(TimelineMonth other) {
    return Comparator.comparingInt(TimelineMonth::year).thenComparingInt(TimelineMonth::month).compare(this, other);
  }
}
