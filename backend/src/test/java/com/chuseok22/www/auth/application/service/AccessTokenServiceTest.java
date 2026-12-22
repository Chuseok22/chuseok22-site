package com.chuseok22.www.auth.application.service;

import static org.assertj.core.api.Assertions.assertThat;

import com.chuseok22.www.auth.core.constant.AuthRole;
import com.chuseok22.www.auth.core.type.IssuedAccessToken;
import com.chuseok22.www.auth.infrastructure.config.JwtConfig;
import com.chuseok22.www.auth.infrastructure.properties.AuthProperties;
import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.time.ZoneOffset;
import javax.crypto.SecretKey;
import org.junit.jupiter.api.Test;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.jwt.JwtDecoder;

class AccessTokenServiceTest {

  private static final Instant NOW = Instant.parse("2026-12-23T00:00:00Z");

  private final AuthProperties authProperties =
      new AuthProperties("synthetic-secret-key-for-unit-test-0123456789", Duration.ofHours(1), null, null);
  private final JwtConfig jwtConfig = new JwtConfig();
  private final SecretKey secretKey = jwtConfig.jwtSecretKey(authProperties);
  private final AccessTokenService accessTokenService = new AccessTokenService(
      jwtConfig.jwtEncoder(secretKey), authProperties, Clock.fixed(NOW, ZoneOffset.UTC));

  @Test
  void 발급한_토큰을_같은_키의_디코더로_해석하면_클레임이_맞다() {
    IssuedAccessToken issued = accessTokenService.issue("admin", AuthRole.ADMIN);

    JwtDecoder decoder = jwtConfig.jwtDecoder(secretKey);
    Jwt jwt = decoder.decode(issued.token());

    assertThat(jwt.getSubject()).isEqualTo("admin");
    assertThat(jwt.<String>getClaim("role")).isEqualTo("ADMIN");
    assertThat(jwt.getIssuedAt()).isEqualTo(NOW);
    assertThat(jwt.getExpiresAt()).isEqualTo(NOW.plus(Duration.ofHours(1)));
    assertThat(issued.expiresAt()).isEqualTo(NOW.plus(Duration.ofHours(1)));
  }
}
