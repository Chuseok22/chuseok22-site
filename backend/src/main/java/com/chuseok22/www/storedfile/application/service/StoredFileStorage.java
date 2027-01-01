package com.chuseok22.www.storedfile.application.service;

import com.chuseok22.www.storedfile.infrastructure.properties.MediaProperties;
import java.io.IOException;
import java.io.UncheckedIOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardOpenOption;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

/** 키는 서버가 만든 값만 받는다. 같은 키에 덮어쓰지 않는다. */
@Component
@RequiredArgsConstructor
public class StoredFileStorage {

  private final MediaProperties mediaProperties;

  public void write(String storageKey, byte[] content) {
    Path path = resolve(storageKey);
    try {
      Files.createDirectories(path.getParent());
      Files.write(path, content, StandardOpenOption.CREATE_NEW, StandardOpenOption.WRITE);
    } catch (IOException e) {
      UncheckedIOException failure = new UncheckedIOException("파일 저장 실패: " + storageKey, e);
      deleteAfterFailure(storageKey, failure);
      throw failure;
    }
  }

  public void delete(String storageKey) {
    try {
      Files.deleteIfExists(resolve(storageKey));
    } catch (IOException e) {
      throw new UncheckedIOException("파일 삭제 실패: " + storageKey, e);
    }
  }

  /** 정리까지 실패해도 원래 실패 원인이 가려지지 않게 한다. */
  public void deleteAfterFailure(String storageKey, RuntimeException failure) {
    try {
      delete(storageKey);
    } catch (UncheckedIOException cleanupFailure) {
      failure.addSuppressed(cleanupFailure);
    }
  }

  private Path resolve(String storageKey) {
    Path root = Path.of(mediaProperties.rootPath()).toAbsolutePath().normalize();
    Path path = root.resolve(storageKey).normalize();
    if (!path.startsWith(root)) {
      throw new IllegalArgumentException("저장 위치를 벗어난 키: " + storageKey);
    }
    return path;
  }
}
