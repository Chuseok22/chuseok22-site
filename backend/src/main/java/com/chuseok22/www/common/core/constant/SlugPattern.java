package com.chuseok22.www.common.core.constant;

import lombok.AccessLevel;
import lombok.NoArgsConstructor;

// 주소에 그대로 들어가는 글자. 기존 사이트의 글 주소를 모두 받아들인다
@NoArgsConstructor(access = AccessLevel.PRIVATE)
public final class SlugPattern {

  public static final String REGEXP = "[a-z0-9]+(-[a-z0-9]+)*";
  public static final String MESSAGE = "주소는 영문 소문자, 숫자, 하이픈(-)으로 입력해 주세요";
  public static final int MAX_LENGTH = 100;
  public static final String LENGTH_MESSAGE = "주소는 100자 이하로 입력해 주세요";
}
