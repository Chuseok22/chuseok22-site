package com.chuseok22.www.auth.application.service;

import com.chuseok22.www.auth.application.dto.response.TokenResponse;
import com.chuseok22.www.auth.core.constant.AuthRole;
import com.chuseok22.www.auth.core.type.IssuedAccessToken;
import com.chuseok22.www.auth.core.type.IssuedRefreshToken;
import com.chuseok22.www.auth.infrastructure.properties.AdminProperties;
import com.chuseok22.www.common.application.exception.CustomException;
import com.chuseok22.www.common.application.exception.ErrorCode;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.UUID;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AdminAuthService {

  private final AdminProperties adminProperties;
  private final PasswordEncoder passwordEncoder;
  private final AccessTokenService accessTokenService;
  private final RefreshTokenService refreshTokenService;
  // 아이디가 틀려도 같은 비용의 BCrypt 비교를 하려는 용도다. 어떤 비밀번호와도 일치하지 않는다
  private final String dummyPasswordHash;

  public AdminAuthService(AdminProperties adminProperties, PasswordEncoder passwordEncoder,
      AccessTokenService accessTokenService, RefreshTokenService refreshTokenService) {
    this.adminProperties = adminProperties;
    this.passwordEncoder = passwordEncoder;
    this.accessTokenService = accessTokenService;
    this.refreshTokenService = refreshTokenService;
    this.dummyPasswordHash = passwordEncoder.encode(UUID.randomUUID().toString());
  }

  public TokenResponse login(String username, String password) {
    boolean isUsernameValid = isConfiguredUsername(username);
    String hashToCompare = isUsernameValid ? adminProperties.passwordHash() : dummyPasswordHash;
    boolean isPasswordValid = passwordEncoder.matches(password, hashToCompare);
    if (!isUsernameValid || !isPasswordValid) {
      throw new CustomException(ErrorCode.INVALID_CREDENTIALS);
    }
    return toTokenResponse(refreshTokenService.issue(adminProperties.username(), AuthRole.ADMIN));
  }

  public TokenResponse refresh(String rawRefreshToken) {
    IssuedRefreshToken rotated = refreshTokenService.rotate(rawRefreshToken);
    // 아이디를 바꾸면 이전 아이디로 발급된 RT가 통하지 않게 한다
    if (!isConfiguredUsername(rotated.subject())) {
      throw new CustomException(ErrorCode.UNAUTHORIZED);
    }
    return toTokenResponse(rotated);
  }

  public void logout(String rawRefreshToken) {
    refreshTokenService.revoke(rawRefreshToken);
  }

  private TokenResponse toTokenResponse(IssuedRefreshToken refreshToken) {
    IssuedAccessToken accessToken = accessTokenService.issue(refreshToken.subject(), refreshToken.role());
    return new TokenResponse(accessToken.token(), accessToken.expiresAt(),
        refreshToken.token(), refreshToken.expiresAt());
  }

  private boolean isConfiguredUsername(String username) {
    return MessageDigest.isEqual(
        username.getBytes(StandardCharsets.UTF_8),
        adminProperties.username().getBytes(StandardCharsets.UTF_8));
  }
}
