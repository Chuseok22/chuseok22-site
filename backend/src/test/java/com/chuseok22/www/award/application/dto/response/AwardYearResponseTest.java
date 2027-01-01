package com.chuseok22.www.award.application.dto.response;

import static org.assertj.core.api.Assertions.assertThat;

import com.chuseok22.www.award.infrastructure.entity.Award;
import java.util.List;
import org.junit.jupiter.api.Test;

class AwardYearResponseTest {

  @Test
  void groupByYear_mergesSeparatedYearsInFirstSeenOrder() {
    List<AwardYearResponse> years = AwardYearResponse.groupByYear(
        List.of(award("2022—23", "가"), award("2026", "나"), award("2022—23", "다")));

    assertThat(years).extracting(AwardYearResponse::year).containsExactly("2022—23", "2026");
    assertThat(years.get(0).items()).extracting(AwardResponse::title).containsExactly("가", "다");
    assertThat(years.get(1).items()).extracting(AwardResponse::title).containsExactly("나");
  }

  @Test
  void groupByYear_returnsEmptyListWithoutAwards() {
    assertThat(AwardYearResponse.groupByYear(List.of())).isEmpty();
  }

  private Award award(String year, String title) {
    return Award.builder().year(year).title(title).build();
  }
}
