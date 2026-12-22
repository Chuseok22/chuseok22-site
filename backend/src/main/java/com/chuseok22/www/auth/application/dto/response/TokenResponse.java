package com.chuseok22.www.auth.application.dto.response;

import java.time.Instant;

public record TokenResponse(
    String accessToken,
    Instant accessTokenExpiresAt,
    String refreshToken,
    Instant refreshTokenExpiresAt
) {

}
