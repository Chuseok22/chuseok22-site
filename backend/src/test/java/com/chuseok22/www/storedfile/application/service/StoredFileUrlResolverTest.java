package com.chuseok22.www.storedfile.application.service;

import static org.assertj.core.api.Assertions.assertThat;

import com.chuseok22.www.storedfile.core.constant.StoredFileKind;
import com.chuseok22.www.storedfile.core.constant.StoredFileVisibility;
import com.chuseok22.www.storedfile.infrastructure.entity.StoredFile;
import com.chuseok22.www.storedfile.infrastructure.properties.MediaProperties;
import java.util.Optional;
import org.junit.jupiter.api.Test;

class StoredFileUrlResolverTest {

  private static final String STORAGE_KEY = "public/ab/cd.webp";

  @Test
  void publicFile_joinsBaseUrlAndKey() {
    StoredFileUrlResolver resolver = new StoredFileUrlResolver(new MediaProperties("https://api.example.com/media", "/media"));

    Optional<String> url = resolver.publicUrl(storedFile(StoredFileVisibility.PUBLIC, STORAGE_KEY));

    assertThat(url).contains("https://api.example.com/media/public/ab/cd.webp");
  }

  @Test
  void baseUrlWithTrailingSlash_producesSameUrl() {
    StoredFileUrlResolver resolver = new StoredFileUrlResolver(new MediaProperties("https://api.example.com/media/", "/media"));

    Optional<String> url = resolver.publicUrl(storedFile(StoredFileVisibility.PUBLIC, STORAGE_KEY));

    assertThat(url).contains("https://api.example.com/media/public/ab/cd.webp");
  }

  @Test
  void privateFile_hasNoPublicUrl() {
    StoredFileUrlResolver resolver = new StoredFileUrlResolver(new MediaProperties("https://api.example.com/media", "/media"));

    Optional<String> url = resolver.publicUrl(storedFile(StoredFileVisibility.PRIVATE, "private/ab/cd.webp"));

    assertThat(url).isEmpty();
  }

  private StoredFile storedFile(StoredFileVisibility visibility, String storageKey) {
    return StoredFile.builder()
        .storageKey(storageKey)
        .kind(StoredFileKind.IMAGE)
        .visibility(visibility)
        .contentType("image/webp")
        .sizeBytes(1024L)
        .sha256("0".repeat(64))
        .width(100)
        .height(100)
        .build();
  }
}
