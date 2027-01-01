package com.chuseok22.www.award.application.dto.response;

import com.chuseok22.www.award.infrastructure.entity.Award;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.stream.Collectors;

public record AwardYearResponse(String year, List<AwardResponse> items) {

  // 같은 연도가 목록에서 떨어져 있어도 처음 나온 자리의 한 묶음으로 모은다
  public static List<AwardYearResponse> groupByYear(List<Award> awards) {
    return awards.stream()
        .collect(Collectors.groupingBy(
            Award::getYear, LinkedHashMap::new, Collectors.mapping(AwardResponse::from, Collectors.toList())))
        .entrySet().stream()
        .map(group -> new AwardYearResponse(group.getKey(), group.getValue()))
        .toList();
  }
}
