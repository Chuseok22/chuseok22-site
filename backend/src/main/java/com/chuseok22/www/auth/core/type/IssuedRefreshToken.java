package com.chuseok22.www.auth.core.type;

import com.chuseok22.www.auth.core.constant.AuthRole;
import java.time.Instant;

public record IssuedRefreshToken(String token, String subject, AuthRole role, Instant expiresAt) {

}
