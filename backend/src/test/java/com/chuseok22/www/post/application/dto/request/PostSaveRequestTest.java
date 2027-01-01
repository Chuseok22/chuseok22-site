package com.chuseok22.www.post.application.dto.request;

import static org.assertj.core.api.Assertions.assertThat;

import jakarta.validation.ConstraintViolation;
import jakarta.validation.Validation;
import jakarta.validation.Validator;
import java.util.List;
import java.util.UUID;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.NullSource;
import org.junit.jupiter.params.provider.ValueSource;

class PostSaveRequestTest {

  private final Validator validator = Validation.buildDefaultValidatorFactory().getValidator();

  // 기존 사이트에 공개된 글의 주소다. 하나라도 막히면 검색 유입과 링크가 끊긴다
  @ParameterizedTest
  @ValueSource(strings = {
      "smtp-pop3-imap", "whisper", "docker-bind-mount-uidgid-synology-acl", "google-developer-group-1", "ai-2",
      "pr-obsidian-claude-code-ai", "git-worktree", "2", "ai-1", "20260727", "llm", "ai-llm-dlp",
      "eodaego-ai-docker-network", "react-capacitor-accessibility", "mudam-invisible-watermark"
  })
  void existingSlug_isAccepted(String slug) {
    assertThat(messages(slug, "요약", "본문", true)).isEmpty();
  }

  @ParameterizedTest
  @NullSource
  @ValueSource(strings = {
      "", " ", "Whisper", "한글", "a_b", "a b", "a/b", "a.b", "-a", "a-", "a--b", "a\n", "../admin", "a%20b"
  })
  void otherSlug_isRejected(String slug) {
    assertThat(messages(slug, "요약", "본문", true)).containsExactly("주소는 영문 소문자, 숫자, 하이픈(-)으로 입력해 주세요");
  }

  @Test
  void slugLength_isLimited() {
    assertThat(messages("a".repeat(100), "요약", "본문", true)).isEmpty();
    assertThat(messages("a".repeat(101), "요약", "본문", true)).containsExactly("주소는 100자 이하로 입력해 주세요");
  }

  @Test
  void blankSummaryOrContent_isAcceptedOnlyForDraft() {
    assertThat(messages("a", "", "", false)).isEmpty();
    assertThat(messages("a", "", "본문", true)).containsExactly("공개하려면 요약과 본문을 입력해 주세요");
    assertThat(messages("a", "요약", " \n", true)).containsExactly("공개하려면 요약과 본문을 입력해 주세요");
  }

  private List<String> messages(String slug, String summary, String content, boolean published) {
    PostSaveRequest request = new PostSaveRequest(
        slug, "제목", summary, content, UUID.randomUUID(), List.of(), published, null, null, null);
    return validator.validate(request).stream().map(ConstraintViolation::getMessage).toList();
  }
}
