package com.chuseok22.www.common.application.exception;

import static org.assertj.core.api.Assertions.assertThat;

import java.util.List;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.HttpMediaTypeNotAcceptableException;
import org.springframework.web.bind.MissingRequestHeaderException;
import org.springframework.web.server.ResponseStatusException;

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

  @Test
  void notAcceptable_mapsTo406() {
    ResponseEntity<ErrorResponse> response =
        handler.handleNotAcceptable(new HttpMediaTypeNotAcceptableException(List.of()));

    assertThat(response.getStatusCode()).isEqualTo(HttpStatus.NOT_ACCEPTABLE);
    assertThat(response.getBody().errorCode()).isEqualTo("NOT_ACCEPTABLE");
  }

  @Test
  void missingRequestHeader_mapsTo400() throws NoSuchMethodException {
    var parameter = new org.springframework.core.MethodParameter(
        GlobalExceptionHandlerTest.class.getDeclaredMethod("headerSample", String.class), 0);

    ResponseEntity<ErrorResponse> response =
        handler.handleBindingError(new MissingRequestHeaderException("X-Sample", parameter));

    assertThat(response.getStatusCode()).isEqualTo(HttpStatus.BAD_REQUEST);
    assertThat(response.getBody().errorCode()).isEqualTo("INVALID_REQUEST");
  }

  @Test
  void responseStatusException_keepsItsStatus() {
    ResponseEntity<ErrorResponse> notFound =
        handler.handleResponseStatus(new ResponseStatusException(HttpStatus.NOT_FOUND, "internal detail"));
    ResponseEntity<ErrorResponse> conflict =
        handler.handleResponseStatus(new ResponseStatusException(HttpStatus.CONFLICT, "internal detail"));
    ResponseEntity<ErrorResponse> unavailable =
        handler.handleResponseStatus(new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE, "internal detail"));

    assertThat(notFound.getStatusCode()).isEqualTo(HttpStatus.NOT_FOUND);
    assertThat(notFound.getBody().errorCode()).isEqualTo("RESOURCE_NOT_FOUND");
    assertThat(notFound.getBody().errorMessage()).isEqualTo(ErrorCode.RESOURCE_NOT_FOUND.getMessage());
    assertThat(conflict.getStatusCode()).isEqualTo(HttpStatus.CONFLICT);
    assertThat(conflict.getBody().errorCode()).isEqualTo("INVALID_REQUEST");
    assertThat(conflict.getBody().errorMessage()).isEqualTo(ErrorCode.INVALID_REQUEST.getMessage());
    assertThat(unavailable.getStatusCode()).isEqualTo(HttpStatus.SERVICE_UNAVAILABLE);
    assertThat(unavailable.getBody().errorCode()).isEqualTo("INTERNAL_SERVER_ERROR");
    assertThat(unavailable.getBody().errorMessage()).isEqualTo(ErrorCode.INTERNAL_SERVER_ERROR.getMessage());
  }

  @SuppressWarnings("unused")
  private void headerSample(String header) {
  }
}
