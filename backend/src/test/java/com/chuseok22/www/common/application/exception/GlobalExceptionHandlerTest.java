package com.chuseok22.www.common.application.exception;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

class GlobalExceptionHandlerTest {

  private final GlobalExceptionHandler handler = new GlobalExceptionHandler();

  @Test
  void customException_mapsToItsStatusAndCode() {
    ResponseEntity<ErrorResponse> response =
        handler.handleCustomException(new CustomException(ErrorCode.PROFILE_NOT_FOUND));

    assertThat(response.getStatusCode()).isEqualTo(HttpStatus.NOT_FOUND);
    assertThat(response.getBody().errorCode()).isEqualTo("PROFILE_NOT_FOUND");
    assertThat(response.getBody().errorMessage()).isEqualTo("프로필을 찾을 수 없습니다");
  }

  @Test
  void unexpectedException_hidesInternalMessage() {
    ResponseEntity<ErrorResponse> response =
        handler.handleUnexpected(new RuntimeException("db password=secret"));

    assertThat(response.getStatusCode()).isEqualTo(HttpStatus.INTERNAL_SERVER_ERROR);
    assertThat(response.getBody().errorCode()).isEqualTo("INTERNAL_SERVER_ERROR");
    assertThat(response.getBody().errorMessage()).doesNotContain("secret");
  }
}
