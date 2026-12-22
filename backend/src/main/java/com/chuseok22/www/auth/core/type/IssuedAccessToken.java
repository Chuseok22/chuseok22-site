package com.chuseok22.www.auth.core.type;

import java.time.Instant;

public record IssuedAccessToken(String token, Instant expiresAt) {

}
