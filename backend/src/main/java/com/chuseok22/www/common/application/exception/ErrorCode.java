package com.chuseok22.www.common.application.exception;

import lombok.Getter;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;

@Getter
@RequiredArgsConstructor
public enum ErrorCode {

  INVALID_REQUEST(HttpStatus.BAD_REQUEST, "잘못된 요청입니다"),
  MALFORMED_REQUEST_BODY(HttpStatus.BAD_REQUEST, "요청 본문 형식이 올바르지 않습니다"),
  INVALID_ORDER(HttpStatus.BAD_REQUEST, "순서 목록이 저장된 항목과 다릅니다. 새로고침한 뒤 다시 시도해 주세요"),
  RESOURCE_NOT_FOUND(HttpStatus.NOT_FOUND, "요청한 대상을 찾을 수 없습니다"),
  METHOD_NOT_ALLOWED(HttpStatus.METHOD_NOT_ALLOWED, "허용되지 않는 요청 방식입니다"),
  UNSUPPORTED_MEDIA_TYPE(HttpStatus.UNSUPPORTED_MEDIA_TYPE, "지원하지 않는 요청 형식입니다"),
  NOT_ACCEPTABLE(HttpStatus.NOT_ACCEPTABLE, "지원하지 않는 응답 형식입니다"),
  INTERNAL_SERVER_ERROR(HttpStatus.INTERNAL_SERVER_ERROR, "서버에 문제가 발생했습니다"),
  UNAUTHORIZED(HttpStatus.UNAUTHORIZED, "인증이 필요합니다"),
  INVALID_CREDENTIALS(HttpStatus.UNAUTHORIZED, "아이디 또는 비밀번호가 올바르지 않습니다"),
  FORBIDDEN(HttpStatus.FORBIDDEN, "접근 권한이 없습니다"),
  PROFILE_NOT_FOUND(HttpStatus.NOT_FOUND, "프로필을 찾을 수 없습니다"),
  APPROACH_NOT_FOUND(HttpStatus.NOT_FOUND, "일하는 방식 항목을 찾을 수 없습니다"),
  CAREER_NOT_FOUND(HttpStatus.NOT_FOUND, "경력을 찾을 수 없습니다"),
  TIMELINE_ITEM_NOT_FOUND(HttpStatus.NOT_FOUND, "타임라인 항목을 찾을 수 없습니다"),
  RECORD_GROUP_NOT_FOUND(HttpStatus.NOT_FOUND, "학력과 활동 묶음을 찾을 수 없습니다"),
  QUALIFICATION_NOT_FOUND(HttpStatus.NOT_FOUND, "자격 항목을 찾을 수 없습니다"),
  AWARD_NOT_FOUND(HttpStatus.NOT_FOUND, "수상 항목을 찾을 수 없습니다"),
  EMPTY_FILE(HttpStatus.BAD_REQUEST, "빈 파일은 올릴 수 없습니다"),
  UNSUPPORTED_IMAGE_FORMAT(HttpStatus.BAD_REQUEST, "JPG, PNG, WebP 이미지만 올릴 수 있습니다"),
  FILE_TOO_LARGE(HttpStatus.CONTENT_TOO_LARGE, "파일은 10MB 이하만 올릴 수 있습니다"),
  IMAGE_FILE_NOT_FOUND(HttpStatus.BAD_REQUEST, "이미지를 찾을 수 없습니다. 다시 올려 주세요"),
  STORED_FILE_IN_USE(HttpStatus.BAD_REQUEST, "사용 중인 파일은 지울 수 없습니다"),
  PROJECT_NOT_FOUND(HttpStatus.NOT_FOUND, "프로젝트를 찾을 수 없습니다");

  private final HttpStatus httpStatus;
  private final String message;
}
