package com.chuseok22.www.auth.application.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.BDDMockito.given;
import static org.mockito.Mockito.mock;

import com.chuseok22.www.auth.application.dto.response.TokenResponse;
import com.chuseok22.www.auth.core.constant.AuthRole;
import com.chuseok22.www.auth.core.type.IssuedAccessToken;
import com.chuseok22.www.auth.core.type.IssuedRefreshToken;
import com.chuseok22.www.auth.infrastructure.properties.AdminProperties;
import com.chuseok22.www.common.application.exception.CustomException;
import com.chuseok22.www.common.application.exception.ErrorCode;
import java.time.Instant;
import org.junit.jupiter.api.Test;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

class AdminAuthServiceTest {

  private static final Instant ACCESS_EXPIRES_AT = Instant.parse("2026-12-23T01:00:00Z");
  private static final Instant REFRESH_EXPIRES_AT = Instant.parse("2027-01-22T00:00:00Z");

  private final PasswordEncoder passwordEncoder = new BCryptPasswordEncoder(4);
  private final AdminProperties adminProperties =
      new AdminProperties("synthetic-admin", passwordEncoder.encode("synthetic-password"));
  private final AccessTokenService accessTokenService = mock(AccessTokenService.class);
  private final RefreshTokenService refreshTokenService = mock(RefreshTokenService.class);
  private final AdminAuthService adminAuthService =
      new AdminAuthService(adminProperties, passwordEncoder, accessTokenService, refreshTokenService);

  @Test
  void 로그인에_성공하면_토큰_쌍을_반환한다() {
    given(refreshTokenService.issue("synthetic-admin", AuthRole.ADMIN))
        .willReturn(new IssuedRefreshToken("raw-rt", "synthetic-admin", AuthRole.ADMIN, REFRESH_EXPIRES_AT));
    given(accessTokenService.issue("synthetic-admin", AuthRole.ADMIN))
        .willReturn(new IssuedAccessToken("access-token", ACCESS_EXPIRES_AT));

    TokenResponse response = adminAuthService.login("synthetic-admin", "synthetic-password");

    assertThat(response).isEqualTo(
        new TokenResponse("access-token", ACCESS_EXPIRES_AT, "raw-rt", REFRESH_EXPIRES_AT));
  }

  @Test
  void 아이디가_틀린_경우와_비밀번호가_틀린_경우는_같은_예외다() {
    CustomException wrongUsername = catchLoginFailure("other-admin", "synthetic-password");
    CustomException wrongPassword = catchLoginFailure("synthetic-admin", "wrong-password");

    assertThat(wrongUsername.getErrorCode()).isEqualTo(ErrorCode.INVALID_CREDENTIALS);
    assertThat(wrongPassword.getErrorCode()).isEqualTo(wrongUsername.getErrorCode());
    assertThat(wrongPassword.getMessage()).isEqualTo(wrongUsername.getMessage());
  }

  @Test
  void 갱신에_성공하면_새_토큰_쌍을_반환한다() {
    given(refreshTokenService.rotate("old-rt"))
        .willReturn(new IssuedRefreshToken("new-rt", "synthetic-admin", AuthRole.ADMIN, REFRESH_EXPIRES_AT));
    given(accessTokenService.issue("synthetic-admin", AuthRole.ADMIN))
        .willReturn(new IssuedAccessToken("access-token", ACCESS_EXPIRES_AT));

    TokenResponse response = adminAuthService.refresh("old-rt");

    assertThat(response.refreshToken()).isEqualTo("new-rt");
    assertThat(response.accessToken()).isEqualTo("access-token");
  }

  @Test
  void 갱신한_토큰의_subject가_현재_관리자_아이디와_다르면_거부한다() {
    given(refreshTokenService.rotate(anyString()))
        .willReturn(new IssuedRefreshToken("new-rt", "previous-admin", AuthRole.ADMIN, REFRESH_EXPIRES_AT));

    assertThatThrownBy(() -> adminAuthService.refresh("old-rt"))
        .isInstanceOfSatisfying(CustomException.class,
            exception -> assertThat(exception.getErrorCode()).isEqualTo(ErrorCode.UNAUTHORIZED));
  }

  @Test
  void 갱신이_거부되면_예외가_그대로_전달된다() {
    given(refreshTokenService.rotate("bad-rt")).willThrow(new CustomException(ErrorCode.UNAUTHORIZED));

    assertThatThrownBy(() -> adminAuthService.refresh("bad-rt")).isInstanceOf(CustomException.class);
  }

  @Test
  void 로그아웃은_예외_없이_끝난다() {
    adminAuthService.logout("some-rt");
  }

  private CustomException catchLoginFailure(String username, String password) {
    try {
      adminAuthService.login(username, password);
    } catch (CustomException exception) {
      return exception;
    }
    throw new AssertionError("로그인이 실패해야 한다");
  }
}
