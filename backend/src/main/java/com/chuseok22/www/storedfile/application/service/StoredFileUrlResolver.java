package com.chuseok22.www.storedfile.application.service;

import com.chuseok22.www.storedfile.core.constant.StoredFileVisibility;
import com.chuseok22.www.storedfile.infrastructure.entity.StoredFile;
import com.chuseok22.www.storedfile.infrastructure.properties.MediaProperties;
import java.util.Optional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class StoredFileUrlResolver {

  private final MediaProperties mediaProperties;

  /** 비공개 파일은 공개 URL이 없다. 기준 URL 끝의 슬래시는 있어도 없어도 같은 결과가 나오게 제거한다. */
  public Optional<String> publicUrl(StoredFile file) {
    if (file.getVisibility() != StoredFileVisibility.PUBLIC) {
      return Optional.empty();
    }
    String baseUrl = mediaProperties.baseUrl().replaceAll("/+$", "");
    return Optional.of(baseUrl + "/" + file.getStorageKey());
  }
}
