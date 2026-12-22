package com.chuseok22.www.auth.application.service;

import com.chuseok22.www.auth.core.constant.AuthRole;
import com.chuseok22.www.auth.core.type.IssuedRefreshToken;
import com.chuseok22.www.auth.infrastructure.entity.RefreshToken;
import com.chuseok22.www.auth.infrastructure.properties.AuthProperties;
import com.chuseok22.www.auth.infrastructure.repository.RefreshTokenRepository;
import com.chuseok22.www.common.application.exception.CustomException;
import com.chuseok22.www.common.application.exception.ErrorCode;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.time.Clock;
import java.time.Instant;
import java.util.Base64;
import java.util.HexFormat;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class RefreshTokenService {

  private static final int TOKEN_BYTE_LENGTH = 32;

  private final RefreshTokenRepository refreshTokenRepository;
  private final AuthProperties authProperties;
  private final Clock clock;
  private final SecureRandom secureRandom = new SecureRandom();

  @Transactional
  public IssuedRefreshToken issue(String subject, AuthRole role) {
    Instant expiresAt = clock.instant().plus(authProperties.refreshTokenTtl());
    return save(UUID.randomUUID(), subject, role, expiresAt);
  }

  // 재사용 감지로 family를 폐기한 뒤 UNAUTHORIZED를 던지므로, 그 폐기가 롤백되지 않게 한다.
  @Transactional(noRollbackFor = CustomException.class)
  public IssuedRefreshToken rotate(String rawRefreshToken) {
    String tokenHash = hash(rawRefreshToken);
    RefreshToken found = refreshTokenRepository.findByTokenHash(tokenHash)
        .orElseThrow(() -> new CustomException(ErrorCode.UNAUTHORIZED));
    Instant now = clock.instant();

    if (refreshTokenRepository.markRotated(tokenHash, now) == 1) {
      return saveSuccessor(found);
    }

    RefreshToken current = refreshTokenRepository.findByTokenHash(tokenHash)
        .orElseThrow(() -> new CustomException(ErrorCode.UNAUTHORIZED));
    if (current.getRevokedAt() != null || !current.getExpiresAt().isAfter(now)) {
      throw new CustomException(ErrorCode.UNAUTHORIZED);
    }
    if (current.getRotatedAt() != null
        && !current.getRotatedAt().plus(authProperties.refreshGracePeriod()).isBefore(now)) {
      return saveSuccessor(current);
    }
    refreshTokenRepository.revokeFamily(current.getFamilyId(), now);
    throw new CustomException(ErrorCode.UNAUTHORIZED);
  }

  @Transactional
  public void revoke(String rawRefreshToken) {
    refreshTokenRepository.findByTokenHash(hash(rawRefreshToken))
        .ifPresent(token -> refreshTokenRepository.revokeFamily(token.getFamilyId(), clock.instant()));
  }

  private IssuedRefreshToken saveSuccessor(RefreshToken previous) {
    return save(previous.getFamilyId(), previous.getSubject(), previous.getRole(), previous.getExpiresAt());
  }

  private IssuedRefreshToken save(UUID familyId, String subject, AuthRole role, Instant expiresAt) {
    byte[] randomBytes = new byte[TOKEN_BYTE_LENGTH];
    secureRandom.nextBytes(randomBytes);
    String rawToken = Base64.getUrlEncoder().withoutPadding().encodeToString(randomBytes);
    refreshTokenRepository.save(RefreshToken.builder()
        .familyId(familyId)
        .subject(subject)
        .role(role)
        .tokenHash(hash(rawToken))
        .expiresAt(expiresAt)
        .build());
    return new IssuedRefreshToken(rawToken, subject, role, expiresAt);
  }

  private String hash(String rawToken) {
    try {
      byte[] digest = MessageDigest.getInstance("SHA-256").digest(rawToken.getBytes(StandardCharsets.UTF_8));
      return HexFormat.of().formatHex(digest);
    } catch (NoSuchAlgorithmException exception) {
      throw new IllegalStateException("SHA-256 알고리즘을 사용할 수 없습니다", exception);
    }
  }
}
