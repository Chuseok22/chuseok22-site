package com.chuseok22.www.auth.infrastructure.config;

import com.chuseok22.www.common.application.exception.ErrorCode;
import com.chuseok22.www.common.application.exception.ErrorResponse;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.web.AuthenticationEntryPoint;
import org.springframework.security.web.access.AccessDeniedHandler;
import org.springframework.stereotype.Component;
import tools.jackson.databind.json.JsonMapper;

// 필터 단계 예외는 GlobalExceptionHandler가 받지 못하므로 같은 ErrorResponse 모양으로 직접 쓴다
@Component
@RequiredArgsConstructor
public class AuthErrorResponseWriter implements AuthenticationEntryPoint, AccessDeniedHandler {

  private final JsonMapper jsonMapper;

  @Override
  public void commence(HttpServletRequest request, HttpServletResponse response,
      AuthenticationException authException) throws IOException {
    write(response, ErrorCode.UNAUTHORIZED);
  }

  @Override
  public void handle(HttpServletRequest request, HttpServletResponse response,
      AccessDeniedException accessDeniedException) throws IOException {
    write(response, ErrorCode.FORBIDDEN);
  }

  private void write(HttpServletResponse response, ErrorCode errorCode) throws IOException {
    response.setStatus(errorCode.getHttpStatus().value());
    response.setContentType("application/json;charset=UTF-8");
    response.getOutputStream().write(jsonMapper.writeValueAsBytes(ErrorResponse.of(errorCode)));
  }
}
