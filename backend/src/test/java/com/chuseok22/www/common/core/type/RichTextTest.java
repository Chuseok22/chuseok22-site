package com.chuseok22.www.common.core.type;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import jakarta.validation.ConstraintViolation;
import jakarta.validation.Validation;
import jakarta.validation.Validator;
import java.util.List;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import tools.jackson.core.JacksonException;
import tools.jackson.databind.json.JsonMapper;

class RichTextTest {

  private final JsonMapper jsonMapper = JsonMapper.builder().build();
  private final Validator validator = Validation.buildDefaultValidatorFactory().getValidator();

  @Test
  void mixedSegments_keepTheirShapeThroughJson() {
    String json = """
        ["보통 ",{"text":"밑줄","emphasis":"underline"},{"text":"굵게","emphasis":"bold"}]""";

    RichText richText = jsonMapper.readValue(json, RichText.class);

    assertThat(richText.segments()).containsExactly(
        new RichSegment("보통 ", null), new RichSegment("밑줄", "underline"), new RichSegment("굵게", "bold"));
    assertThat(jsonMapper.writeValueAsString(richText)).isEqualTo(json);
  }

  @ParameterizedTest
  @ValueSource(strings = {
      "\"문자열\"",
      "[1]",
      "[null]",
      "[\"\"]",
      "[[\"중첩\"]]",
      "[{\"text\":\"강조 없음\"}]",
      "[{\"text\":1,\"emphasis\":\"bold\"}]",
      "[{\"text\":\"모르는 강조\",\"emphasis\":\"italic\"}]",
      "[{\"text\":\"모르는 필드\",\"emphasis\":\"bold\",\"href\":\"x\"}]"
  })
  void unknownShape_isRejected(String json) {
    assertThatThrownBy(() -> jsonMapper.readValue(json, RichText.class)).isInstanceOf(JacksonException.class);
  }

  @Test
  void length_isLimitedAcrossSegments() {
    assertThat(messages("a".repeat(1000), "b".repeat(1000))).isEmpty();
    assertThat(messages("a".repeat(1000), "b".repeat(1001))).containsExactly("본문은 2000자 이하로 입력해 주세요");
  }

  @Test
  void blankText_isRejected() {
    assertThat(messages()).containsExactly("본문을 입력해 주세요");
    assertThat(messages(" ", "\n")).containsExactly("본문을 입력해 주세요");
  }

  private List<String> messages(String... texts) {
    RichText richText = new RichText(List.of(texts).stream().map(text -> new RichSegment(text, null)).toList());
    return validator.validate(richText).stream().map(ConstraintViolation::getMessage).toList();
  }
}
