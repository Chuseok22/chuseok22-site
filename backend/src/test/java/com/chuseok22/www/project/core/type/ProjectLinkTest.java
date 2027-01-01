package com.chuseok22.www.project.core.type;

import static org.assertj.core.api.Assertions.assertThat;

import jakarta.validation.Validation;
import jakarta.validation.Validator;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.NullSource;
import org.junit.jupiter.params.provider.ValueSource;

class ProjectLinkTest {

  private final Validator validator = Validation.buildDefaultValidatorFactory().getValidator();

  @ParameterizedTest
  @ValueSource(strings = {"https://example.com", "http://example.com/a?b=c#d", "https://예시.한국/앱"})
  void webAddress_isAccepted(String href) {
    assertThat(validator.validate(new ProjectLink("링크", href))).isEmpty();
  }

  @ParameterizedTest
  @NullSource
  @ValueSource(strings = {
      "", "javascript:alert(1)", " javascript:alert(1)", "java\nscript:alert(1)", "data:text/html,x", "//example.com",
      "/path", "https://", "https:///path", "https://example.com\njavascript:alert(1)", "ftp://example.com"
  })
  void otherAddress_isRejected(String href) {
    assertThat(validator.validate(new ProjectLink("링크", href))).hasSize(1);
  }
}
