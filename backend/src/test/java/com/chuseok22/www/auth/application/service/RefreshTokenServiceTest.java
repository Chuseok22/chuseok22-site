package com.chuseok22.www.auth.application.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.chuseok22.www.auth.core.constant.AuthRole;
import com.chuseok22.www.auth.core.type.IssuedRefreshToken;
import com.chuseok22.www.auth.infrastructure.entity.RefreshToken;
import com.chuseok22.www.auth.infrastructure.properties.AuthProperties;
import com.chuseok22.www.auth.infrastructure.repository.RefreshTokenRepository;
import com.chuseok22.www.common.application.exception.CustomException;
import com.chuseok22.www.common.application.exception.ErrorCode;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.time.ZoneOffset;
import java.util.HexFormat;
import java.util.Optional;
import java.util.UUID;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class RefreshTokenServiceTest {

  private static final Instant NOW = Instant.parse("2026-12-23T00:00:00Z");
  private static final String SUBJECT = "admin";

  @Mock
  private RefreshTokenRepository refreshTokenRepository;

  private RefreshTokenService refreshTokenService;

  @BeforeEach
  void setUp() {
    AuthProperties authProperties = new AuthProperties("test-secret-test-secret-test-secret", null, null, null);
    refreshTokenService = new RefreshTokenService(refreshTokenRepository, authProperties,
        Clock.fixed(NOW, ZoneOffset.UTC));
  }

  @Test
  void issue_storesOnlyHashWithThirtyDayExpiryAndNewFamily() {
    IssuedRefreshToken issued = refreshTokenService.issue(SUBJECT, AuthRole.ADMIN);

    RefreshToken saved = capturedSavedToken();
    assertThat(saved.getTokenHash()).isEqualTo(sha256(issued.token())).hasSize(64);
    assertThat(saved.getTokenHash()).isNotEqualTo(issued.token());
    assertThat(saved.getExpiresAt()).isEqualTo(NOW.plus(Duration.ofDays(30)));
    assertThat(saved.getFamilyId()).isNotNull();
    assertThat(saved.getSubject()).isEqualTo(SUBJECT);
    assertThat(saved.getRole()).isEqualTo(AuthRole.ADMIN);
    assertThat(issued.expiresAt()).isEqualTo(saved.getExpiresAt());
    assertThat(issued.token()).matches("[A-Za-z0-9_-]{43}");
  }

  @Test
  void rotate_succeedsWithSameFamilyAndSameExpiry() {
    RefreshToken original = storedToken(null, null, NOW.plus(Duration.ofDays(10)));
    when(refreshTokenRepository.findByTokenHash(sha256("raw"))).thenReturn(Optional.of(original));
    when(refreshTokenRepository.markRotated(sha256("raw"), NOW)).thenReturn(1);

    IssuedRefreshToken rotated = refreshTokenService.rotate("raw");

    RefreshToken saved = capturedSavedToken();
    assertThat(saved.getFamilyId()).isEqualTo(original.getFamilyId());
    assertThat(saved.getExpiresAt()).isEqualTo(original.getExpiresAt());
    assertThat(saved.getTokenHash()).isEqualTo(sha256(rotated.token()));
    assertThat(rotated.token()).isNotEqualTo("raw");
    assertThat(rotated.subject()).isEqualTo(SUBJECT);
    assertThat(rotated.expiresAt()).isEqualTo(original.getExpiresAt());
  }

  @Test
  void rotate_withinGracePeriodIssuesNewPairWithoutRevokingFamily() {
    RefreshToken rotated = storedToken(NOW.minusSeconds(10), null, NOW.plus(Duration.ofDays(10)));
    when(refreshTokenRepository.findByTokenHash(sha256("raw"))).thenReturn(Optional.of(rotated));
    when(refreshTokenRepository.markRotated(sha256("raw"), NOW)).thenReturn(0);

    IssuedRefreshToken issued = refreshTokenService.rotate("raw");

    assertThat(capturedSavedToken().getFamilyId()).isEqualTo(rotated.getFamilyId());
    assertThat(issued.token()).isNotEqualTo("raw");
    verify(refreshTokenRepository, never()).revokeFamily(any(), any());
  }

  @Test
  void rotate_afterGracePeriodRevokesFamilyAndRejects() {
    RefreshToken rotated = storedToken(NOW.minusSeconds(60), null, NOW.plus(Duration.ofDays(10)));
    when(refreshTokenRepository.findByTokenHash(sha256("raw"))).thenReturn(Optional.of(rotated));
    when(refreshTokenRepository.markRotated(sha256("raw"), NOW)).thenReturn(0);

    assertThatThrownBy(() -> refreshTokenService.rotate("raw"))
        .isInstanceOfSatisfying(CustomException.class,
            exception -> assertThat(exception.getErrorCode()).isEqualTo(ErrorCode.UNAUTHORIZED));

    verify(refreshTokenRepository).revokeFamily(rotated.getFamilyId(), NOW);
    verify(refreshTokenRepository, never()).save(any());
  }

  @Test
  void rotate_revokedTokenIsRejected() {
    RefreshToken revoked = storedToken(null, NOW.minusSeconds(5), NOW.plus(Duration.ofDays(10)));
    when(refreshTokenRepository.findByTokenHash(sha256("raw"))).thenReturn(Optional.of(revoked));
    when(refreshTokenRepository.markRotated(sha256("raw"), NOW)).thenReturn(0);

    assertThatThrownBy(() -> refreshTokenService.rotate("raw")).isInstanceOf(CustomException.class);
    verify(refreshTokenRepository, never()).save(any());
  }

  @Test
  void rotate_expiredTokenIsRejected() {
    RefreshToken expired = storedToken(null, null, NOW.minusSeconds(1));
    when(refreshTokenRepository.findByTokenHash(sha256("raw"))).thenReturn(Optional.of(expired));
    when(refreshTokenRepository.markRotated(sha256("raw"), NOW)).thenReturn(0);

    assertThatThrownBy(() -> refreshTokenService.rotate("raw")).isInstanceOf(CustomException.class);
    verify(refreshTokenRepository, never()).save(any());
  }

  @Test
  void rotate_unknownTokenIsRejected() {
    when(refreshTokenRepository.findByTokenHash(anyString())).thenReturn(Optional.empty());

    assertThatThrownBy(() -> refreshTokenService.rotate("unknown"))
        .isInstanceOfSatisfying(CustomException.class,
            exception -> assertThat(exception.getErrorCode()).isEqualTo(ErrorCode.UNAUTHORIZED));
  }

  @Test
  void revoke_revokesWholeFamily() {
    RefreshToken stored = storedToken(null, null, NOW.plus(Duration.ofDays(10)));
    when(refreshTokenRepository.findByTokenHash(sha256("raw"))).thenReturn(Optional.of(stored));

    refreshTokenService.revoke("raw");

    verify(refreshTokenRepository).revokeFamily(stored.getFamilyId(), NOW);
  }

  @Test
  void revoke_unknownTokenIsIgnored() {
    when(refreshTokenRepository.findByTokenHash(anyString())).thenReturn(Optional.empty());

    refreshTokenService.revoke("unknown");

    verify(refreshTokenRepository, never()).revokeFamily(any(), any());
  }

  private RefreshToken capturedSavedToken() {
    ArgumentCaptor<RefreshToken> captor = ArgumentCaptor.forClass(RefreshToken.class);
    verify(refreshTokenRepository).save(captor.capture());
    return captor.getValue();
  }

  private RefreshToken storedToken(Instant rotatedAt, Instant revokedAt, Instant expiresAt) {
    return RefreshToken.builder()
        .familyId(UUID.randomUUID())
        .subject(SUBJECT)
        .role(AuthRole.ADMIN)
        .tokenHash(sha256("raw"))
        .expiresAt(expiresAt)
        .rotatedAt(rotatedAt)
        .revokedAt(revokedAt)
        .build();
  }

  private String sha256(String value) {
    try {
      return HexFormat.of().formatHex(MessageDigest.getInstance("SHA-256").digest(value.getBytes(StandardCharsets.UTF_8)));
    } catch (java.security.NoSuchAlgorithmException exception) {
      throw new IllegalStateException(exception);
    }
  }
}
