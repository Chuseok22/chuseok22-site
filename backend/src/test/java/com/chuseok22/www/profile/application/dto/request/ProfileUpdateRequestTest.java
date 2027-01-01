package com.chuseok22.www.profile.application.dto.request;

import static org.assertj.core.api.Assertions.assertThat;

import jakarta.validation.ConstraintViolation;
import jakarta.validation.Validation;
import jakarta.validation.Validator;
import java.util.List;
import java.util.Set;
import org.junit.jupiter.api.Test;

class ProfileUpdateRequestTest {

  private final Validator validator = Validation.buildDefaultValidatorFactory().getValidator();

  @Test
  void validRequest_hasNoViolations() {
    assertThat(validator.validate(request("홍길동", List.of("첫째", "둘째"), null))).isEmpty();
  }

  @Test
  void missingRequiredFields_areRejected() {
    ProfileUpdateRequest request = new ProfileUpdateRequest(" ", null, "", null, null, null, null, null);

    assertThat(messages(validator.validate(request))).contains(
        "이름을 입력해 주세요", "영문 이름을 입력해 주세요", "직무를 입력해 주세요", "소개 문장을 입력해 주세요");
  }

  @Test
  void tooLongName_isRejected() {
    assertThat(messages(validator.validate(request("a".repeat(51), List.of("첫째", "둘째"), null))))
        .containsExactly("이름은 50자 이하로 입력해 주세요");
  }

  @Test
  void tooLongIntroLine_isRejected() {
    assertThat(messages(validator.validate(request("홍길동", List.of("a".repeat(201), "둘째"), null))))
        .containsExactly("소개 문장은 200자 이하로 입력해 주세요");
  }

  @Test
  void introLinesNotTwo_isRejected() {
    assertThat(messages(validator.validate(request("홍길동", List.of("하나"), null))))
        .containsExactly("소개 문장은 2줄이어야 합니다");
    assertThat(messages(validator.validate(request("홍길동", List.of("a", "b", "c"), null))))
        .containsExactly("소개 문장은 2줄이어야 합니다");
  }

  @Test
  void blankIntroLine_isRejected() {
    assertThat(messages(validator.validate(request("홍길동", List.of("첫째", " "), null))))
        .containsExactly("소개 문장을 입력해 주세요");
  }

  @Test
  void invalidEmail_isRejected() {
    assertThat(messages(validator.validate(request("홍길동", List.of("첫째", "둘째"), "not-an-email"))))
        .containsExactly("이메일 형식이 올바르지 않습니다");
  }

  @Test
  void tooLongUrl_isRejected() {
    ProfileUpdateRequest request = new ProfileUpdateRequest("홍길동", "Gildong Hong", "Dev",
        List.of("첫째", "둘째"), null, "https://" + "h".repeat(493), null, null);

    assertThat(messages(validator.validate(request))).containsExactly("GitHub 주소는 500자 이하로 입력해 주세요");
  }

  @Test
  void nonWebUrl_isRejected() {
    for (String url : List.of("foo:bar", "javascript:alert(1)", "https://", "github.com/example")) {
      assertThat(messages(validator.validate(requestWithUrls(url)))).containsExactlyInAnyOrder(
          "GitHub 주소는 http:// 또는 https://로 시작해야 합니다", "LinkedIn 주소는 http:// 또는 https://로 시작해야 합니다");
    }
  }

  @Test
  void webOrBlankUrl_isAccepted() {
    for (String url : List.of("https://github.com/example", "http://example.com", "", " ")) {
      assertThat(validator.validate(requestWithUrls(url))).isEmpty();
    }
  }

  private ProfileUpdateRequest requestWithUrls(String url) {
    return new ProfileUpdateRequest("홍길동", "Gildong Hong", "Dev", List.of("첫째", "둘째"), null, url, url, null);
  }

  private ProfileUpdateRequest request(String name, List<String> introLines, String email) {
    return new ProfileUpdateRequest(name, "Gildong Hong", "Backend Developer", introLines, email, null, null, null);
  }

  private List<String> messages(Set<ConstraintViolation<ProfileUpdateRequest>> violations) {
    return violations.stream().map(ConstraintViolation::getMessage).toList();
  }
}
