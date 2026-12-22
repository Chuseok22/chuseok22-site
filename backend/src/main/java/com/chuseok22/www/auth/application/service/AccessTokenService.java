package com.chuseok22.www.auth.application.service;

import com.chuseok22.www.auth.core.constant.AuthRole;
import com.chuseok22.www.auth.core.type.IssuedAccessToken;
import com.chuseok22.www.auth.infrastructure.properties.AuthProperties;
import java.time.Clock;
import java.time.Instant;
import lombok.RequiredArgsConstructor;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AccessTokenService {

  private final JwtEncoder jwtEncoder;
  private final AuthProperties authProperties;
  private final Clock clock;

  public IssuedAccessToken issue(String subject, AuthRole role) {
    Instant issuedAt = clock.instant();
    Instant expiresAt = issuedAt.plus(authProperties.accessTokenTtl());
    JwtClaimsSet claims = JwtClaimsSet.builder()
        .subject(subject)
        .claim("role", role.name())
        .issuedAt(issuedAt)
        .expiresAt(expiresAt)
        .build();
    // 인코더의 기본 알고리즘이 RS256이라 HS256 키를 고르지 못하므로 헤더에 명시한다
    JwsHeader header = JwsHeader.with(MacAlgorithm.HS256).build();
    String token = jwtEncoder.encode(JwtEncoderParameters.from(header, claims)).getTokenValue();
    return new IssuedAccessToken(token, expiresAt);
  }
}
