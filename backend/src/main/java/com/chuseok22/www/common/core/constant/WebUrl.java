package com.chuseok22.www.common.core.constant;

public final class WebUrl {

  // 공개 화면의 href에 그대로 들어가므로 javascript: 같은 주소를 막는다
  public static final String PATTERN = "https?://[^\\s/?#]\\S*";

  private WebUrl() {
  }
}
