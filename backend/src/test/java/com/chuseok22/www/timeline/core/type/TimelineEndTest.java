package com.chuseok22.www.timeline.core.type;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import tools.jackson.core.JacksonException;
import tools.jackson.databind.json.JsonMapper;

class TimelineEndTest {

  private final JsonMapper jsonMapper = JsonMapper.builder().build();

  @Test
  void ongoing_isConvertedBothWays() {
    TimelineEnd end = jsonMapper.readValue("\"ongoing\"", TimelineEnd.class);

    assertThat(end.month()).isNull();
    assertThat(jsonMapper.writeValueAsString(end)).isEqualTo("\"ongoing\"");
  }

  @Test
  void month_isConvertedBothWays() {
    String json = "{\"year\":2026,\"month\":6}";

    TimelineEnd end = jsonMapper.readValue(json, TimelineEnd.class);

    assertThat(end.month()).isEqualTo(new TimelineMonth(2026, 6));
    assertThat(jsonMapper.writeValueAsString(end)).isEqualTo(json);
  }

  @ParameterizedTest
  @ValueSource(strings = {
      "\"done\"",
      "2026",
      "{\"year\":2026}",
      "{\"year\":\"2026\",\"month\":6}",
      "{\"year\":2026,\"month\":6,\"day\":1}"
  })
  void unknownShape_isRejected(String json) {
    assertThatThrownBy(() -> jsonMapper.readValue(json, TimelineEnd.class)).isInstanceOf(JacksonException.class);
  }
}
