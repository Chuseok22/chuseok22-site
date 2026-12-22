package com.chuseok22.www.auth.application.controller;

import com.chuseok22.www.auth.application.dto.request.LoginRequest;
import com.chuseok22.www.auth.application.dto.request.RefreshRequest;
import com.chuseok22.www.auth.application.dto.response.TokenResponse;
import com.chuseok22.www.auth.application.service.AdminAuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
public class AuthController {

  private final AdminAuthService adminAuthService;

  @PostMapping("/api/admin/login")
  public TokenResponse login(@Valid @RequestBody LoginRequest request) {
    return adminAuthService.login(request.username(), request.password());
  }

  @PostMapping("/api/auth/refresh")
  public TokenResponse refresh(@Valid @RequestBody RefreshRequest request) {
    return adminAuthService.refresh(request.refreshToken());
  }

  @PostMapping("/api/auth/logout")
  @ResponseStatus(HttpStatus.NO_CONTENT)
  public void logout(@Valid @RequestBody RefreshRequest request) {
    adminAuthService.logout(request.refreshToken());
  }

  // 필터 체인의 /api/admin/** 규칙을 통과했다는 사실만 알리는 용도다
  @GetMapping("/api/admin/session")
  @ResponseStatus(HttpStatus.NO_CONTENT)
  public void session() {
  }
}
