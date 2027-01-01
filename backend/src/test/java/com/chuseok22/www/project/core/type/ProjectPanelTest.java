package com.chuseok22.www.project.core.type;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import tools.jackson.core.JacksonException;
import tools.jackson.databind.json.JsonMapper;

class ProjectPanelTest {

  private final JsonMapper jsonMapper = JsonMapper.builder().build();

  @ParameterizedTest
  @ValueSource(strings = {
      "{\"kind\":\"scope\",\"title\":\"담당 범위\",\"rows\":[{\"label\":\"설계\",\"value\":\"앱\"}]}",
      "{\"kind\":\"figures\",\"title\":\"숫자\",\"figures\":[{\"label\":\"회원\",\"value\":\"136\"}]}"
  })
  void eachKind_keepsItsShapeThroughJson(String json) {
    ProjectPanel panel = jsonMapper.readValue(json, ProjectPanel.class);

    assertThat(jsonMapper.readTree(jsonMapper.writeValueAsString(panel))).isEqualTo(jsonMapper.readTree(json));
  }

  @ParameterizedTest
  @ValueSource(strings = {
      "{\"kind\":\"chart\",\"title\":\"모르는 종류\"}",
      "{\"kind\":0,\"title\":\"순번\",\"rows\":[]}",
      "{\"kind\":\"SCOPE\",\"title\":\"대문자\",\"rows\":[]}",
      "{\"title\":\"종류 없음\",\"rows\":[]}"
  })
  void unknownKind_isRejected(String json) {
    assertThatThrownBy(() -> jsonMapper.readValue(json, ProjectPanel.class)).isInstanceOf(JacksonException.class);
  }
}
