package com.chuseok22.www.career.application.dto.response;

import com.chuseok22.www.career.core.type.CareerStat;
import com.chuseok22.www.career.infrastructure.entity.CareerFeature;
import com.chuseok22.www.common.core.type.AccordionRow;
import com.chuseok22.www.common.core.type.RichText;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.List;

// 한 일은 저장할 때마다 새로 만들어져 id가 바뀌므로 내려 주지 않는다
public record CareerFeatureResponse(
    String title,
    RichText body,
    @JsonInclude(JsonInclude.Include.NON_NULL) String statsTitle,
    // 화면은 stats가 있으면 숫자 카드를 그리므로 비었을 때는 뺀다
    @JsonInclude(JsonInclude.Include.NON_EMPTY) List<CareerStat> stats,
    List<AccordionRow> rows
) {

  public static CareerFeatureResponse from(CareerFeature feature) {
    return new CareerFeatureResponse(
        feature.getTitle(), feature.getBody(), feature.getStatsTitle(), feature.getStats(), feature.getAccordionRows());
  }
}
