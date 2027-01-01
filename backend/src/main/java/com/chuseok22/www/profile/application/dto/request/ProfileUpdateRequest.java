package com.chuseok22.www.profile.application.dto.request;

import com.chuseok22.www.common.core.constant.WebUrl;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import java.util.List;
import java.util.UUID;

public record ProfileUpdateRequest(
    @NotBlank(message = "이름을 입력해 주세요")
    @Size(max = 50, message = "이름은 50자 이하로 입력해 주세요")
    String name,

    @NotBlank(message = "영문 이름을 입력해 주세요")
    @Size(max = 100, message = "영문 이름은 100자 이하로 입력해 주세요")
    String englishName,

    @NotBlank(message = "직무를 입력해 주세요")
    @Size(max = 100, message = "직무는 100자 이하로 입력해 주세요")
    String role,

    @NotNull(message = "소개 문장을 입력해 주세요")
    @Size(min = 2, max = 2, message = "소개 문장은 2줄이어야 합니다")
    List<@NotBlank(message = "소개 문장을 입력해 주세요") @Size(max = 200, message = "소개 문장은 200자 이하로 입력해 주세요") String> introLines,

    @Size(max = 255, message = "이메일은 255자 이하로 입력해 주세요")
    @Email(message = "이메일 형식이 올바르지 않습니다")
    String email,

    @Size(max = 500, message = "GitHub 주소는 500자 이하로 입력해 주세요")
    @Pattern(regexp = OPTIONAL_WEB_URL, message = "GitHub 주소는 http:// 또는 https://로 시작해야 합니다")
    String githubUrl,

    @Size(max = 500, message = "LinkedIn 주소는 500자 이하로 입력해 주세요")
    @Pattern(regexp = OPTIONAL_WEB_URL, message = "LinkedIn 주소는 http:// 또는 https://로 시작해야 합니다")
    String linkedinUrl,

    // 비우면 사진을 해제한다
    UUID avatarFileId
) {

  // 비워 둘 수 있다
  private static final String OPTIONAL_WEB_URL = "\\s*|" + WebUrl.PATTERN;
}
