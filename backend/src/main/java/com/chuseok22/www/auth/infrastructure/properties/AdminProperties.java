package com.chuseok22.www.auth.infrastructure.properties;

import jakarta.validation.constraints.NotBlank;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.validation.annotation.Validated;

// 비어 있으면 기동이 실패해야 하므로 기본값을 두지 않는다
@Validated
@ConfigurationProperties(prefix = "app.admin")
public record AdminProperties(
    @NotBlank String username,
    @NotBlank String passwordHash
) {

}
