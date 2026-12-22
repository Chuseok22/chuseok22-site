package com.chuseok22.www.auth.infrastructure.properties;

import jakarta.validation.constraints.NotBlank;
import java.time.Duration;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.validation.annotation.Validated;

@Validated
@ConfigurationProperties(prefix = "app.auth")
public record AuthProperties(
    @NotBlank String jwtSecret,
    Duration accessTokenTtl,
    Duration refreshTokenTtl,
    Duration refreshGracePeriod
) {

  public AuthProperties {
    accessTokenTtl = accessTokenTtl == null ? Duration.ofHours(1) : accessTokenTtl;
    refreshTokenTtl = refreshTokenTtl == null ? Duration.ofDays(30) : refreshTokenTtl;
    refreshGracePeriod = refreshGracePeriod == null ? Duration.ofSeconds(30) : refreshGracePeriod;
  }
}
