package com.chuseok22.www.profile.application.dto.response;

import static org.assertj.core.api.Assertions.assertThat;

import java.util.List;
import org.junit.jupiter.api.Test;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.json.JsonMapper;

class ProfileResponseJsonTest {

  private final JsonMapper jsonMapper = JsonMapper.builder().build();

  @Test
  void serialization_alwaysIncludesAvatarUrl_andOmitsMissingOptionalFields() {
    ProfileResponse response = new ProfileResponse(
        "홍길동", "Gildong Hong", "Backend Developer", List.of("첫째 줄", "둘째 줄"), null, null, null, null, null);

    JsonNode json = jsonMapper.valueToTree(response);

    assertThat(json.has("avatarUrl")).isTrue();
    assertThat(json.get("avatarUrl").isNull()).isTrue();
    assertThat(json.has("avatarFileId")).isTrue();
    assertThat(json.has("email")).isFalse();
    assertThat(json.has("githubUrl")).isFalse();
    assertThat(json.has("linkedinUrl")).isFalse();
    assertThat(json.get("introLines").isArray()).isTrue();
    assertThat(json.get("introLines")).hasSize(2);
    assertThat(json.get("introLines").get(0).isString()).isTrue();
  }
}
