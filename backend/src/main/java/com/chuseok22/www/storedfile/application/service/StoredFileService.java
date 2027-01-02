package com.chuseok22.www.storedfile.application.service;

import com.chuseok22.www.common.application.exception.CustomException;
import com.chuseok22.www.common.application.exception.ErrorCode;
import com.chuseok22.www.storedfile.application.dto.response.StoredFileResponse;
import com.chuseok22.www.storedfile.core.constant.StoredFileKind;
import com.chuseok22.www.storedfile.core.constant.StoredFileVisibility;
import com.chuseok22.www.storedfile.core.type.ImageFormat;
import com.chuseok22.www.storedfile.core.type.ImageHeader;
import com.chuseok22.www.storedfile.core.type.MediaReferences;
import com.chuseok22.www.storedfile.infrastructure.entity.StoredFile;
import com.chuseok22.www.storedfile.infrastructure.repository.StoredFileRepository;
import com.chuseok22.www.storedfile.infrastructure.repository.UnusedStoredFileFinder;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.HexFormat;
import java.util.List;
import java.util.Set;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class StoredFileService {

  private static final int ORIGINAL_FILENAME_MAX_LENGTH = 255;

  private final StoredFileRepository storedFileRepository;
  private final UnusedStoredFileFinder unusedStoredFileFinder;
  private final StoredFileStorage storedFileStorage;
  private final StoredFileUrlResolver storedFileUrlResolver;
  private final ImageHeaderReader imageHeaderReader;
  private final ImageMetadataRemover imageMetadataRemover;

  // 트랜잭션을 걸지 않는다. save가 커밋까지 끝내야 DB 실패를 잡아 저장한 파일을 지울 수 있다
  public StoredFileResponse uploadPublicImage(byte[] uploaded, String originalFilename) {
    if (uploaded.length == 0) {
      throw new CustomException(ErrorCode.EMPTY_FILE);
    }
    ImageHeader header = imageHeaderReader.read(uploaded)
        .orElseThrow(() -> new CustomException(ErrorCode.UNSUPPORTED_IMAGE_FORMAT));
    // 올린 파일은 누구나 받을 수 있으므로 촬영 위치 등을 지운 결과만 저장한다
    byte[] content = imageMetadataRemover.remove(uploaded, header.format())
        .orElseThrow(() -> new CustomException(ErrorCode.DAMAGED_IMAGE));
    StoredFile file = StoredFile.builder()
        .storageKey(newPublicKey(header.format()))
        .kind(StoredFileKind.IMAGE)
        .visibility(StoredFileVisibility.PUBLIC)
        .contentType(header.format().getContentType())
        .sizeBytes(content.length)
        .sha256(sha256(content))
        .width(header.width())
        .height(header.height())
        .originalFilename(cleanFilename(originalFilename))
        .build();

    storedFileStorage.write(file.getStorageKey(), content);
    try {
      return toResponse(storedFileRepository.save(file));
    } catch (RuntimeException e) {
      storedFileStorage.deleteAfterFailure(file.getStorageKey(), e);
      throw e;
    }
  }

  /** 다른 도메인이 화면에 보일 이미지를 연결할 때 쓴다. */
  @Transactional(readOnly = true)
  public StoredFile getPublicImage(UUID id) {
    return storedFileRepository.findById(id)
        .filter(this::isPublicImage)
        .orElseThrow(() -> new CustomException(ErrorCode.IMAGE_FILE_NOT_FOUND));
  }

  /** 마크다운 본문이 가리키는 이미지. 하나라도 없으면 본문을 저장하지 못하게 한다. */
  @Transactional(readOnly = true)
  public List<StoredFile> getContentImages(String content) {
    Set<UUID> ids = MediaReferences.findFileIds(content);
    List<StoredFile> images = storedFileRepository.findAllById(ids).stream().filter(this::isPublicImage).toList();
    if (images.size() != ids.size()) {
      throw new CustomException(ErrorCode.CONTENT_IMAGE_NOT_FOUND);
    }
    return images;
  }

  @Transactional(readOnly = true)
  public List<StoredFileResponse> getUnusedFiles() {
    return storedFileRepository.findAllByIdInOrderByCreatedAtDesc(unusedStoredFileFinder.findUnusedIds()).stream()
        .map(this::toResponse)
        .toList();
  }

  // 사용 여부는 외래 키가 막는다. 파일을 지우지 못하면 행도 되돌려 다시 시도할 수 있게 파일을 나중에 지운다
  @Transactional
  public void deleteFile(UUID id) {
    StoredFile file = storedFileRepository.findById(id)
        .orElseThrow(() -> new CustomException(ErrorCode.RESOURCE_NOT_FOUND));
    try {
      storedFileRepository.delete(file);
      storedFileRepository.flush();
    } catch (DataIntegrityViolationException e) {
      throw new CustomException(ErrorCode.STORED_FILE_IN_USE);
    }
    storedFileStorage.delete(file.getStorageKey());
  }

  private boolean isPublicImage(StoredFile file) {
    return file.getKind() == StoredFileKind.IMAGE && file.getVisibility() == StoredFileVisibility.PUBLIC;
  }

  private String newPublicKey(ImageFormat format) {
    String name = UUID.randomUUID().toString();
    return "public/" + name.substring(0, 2) + "/" + name + "." + format.getExtension();
  }

  private String sha256(byte[] content) {
    try {
      return HexFormat.of().formatHex(MessageDigest.getInstance("SHA-256").digest(content));
    } catch (NoSuchAlgorithmException e) {
      throw new IllegalStateException(e);
    }
  }

  // 관리자 화면에 보여 줄 이름일 뿐 저장 경로에는 쓰지 않는다. 제어 문자는 DB가 거절할 수 있어 뺀다
  private String cleanFilename(String originalFilename) {
    if (originalFilename == null) {
      return null;
    }
    String name = originalFilename.replaceAll("^.*[/\\\\]", "").replaceAll("\\p{Cntrl}", "").strip();
    int length = Math.min(name.codePointCount(0, name.length()), ORIGINAL_FILENAME_MAX_LENGTH);
    return name.isEmpty() ? null : name.substring(0, name.offsetByCodePoints(0, length));
  }

  private StoredFileResponse toResponse(StoredFile file) {
    return new StoredFileResponse(
        file.getId(),
        storedFileUrlResolver.publicUrl(file).orElse(null),
        file.getOriginalFilename(),
        file.getContentType(),
        file.getSizeBytes(),
        file.getWidth(),
        file.getHeight(),
        file.getCreatedAt());
  }
}
