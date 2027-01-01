package com.chuseok22.www.post.application.controller;

import com.chuseok22.www.post.core.constant.PostStatus;
import org.springframework.core.convert.converter.Converter;
import org.springframework.stereotype.Component;

// 주소의 status를 응답과 같은 소문자로 받는다. 기본 변환은 상수 이름(대문자)만 받는다
@Component
public class PostStatusConverter implements Converter<String, PostStatus> {

  @Override
  public PostStatus convert(String source) {
    return PostStatus.from(source);
  }
}
