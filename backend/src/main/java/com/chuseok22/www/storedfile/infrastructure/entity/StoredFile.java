package com.chuseok22.www.storedfile.infrastructure.entity;

import com.chuseok22.www.common.infrastructure.persistence.BaseEntity;
import com.chuseok22.www.storedfile.core.constant.StoredFileKind;
import com.chuseok22.www.storedfile.core.constant.StoredFileVisibility;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Table;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@Entity
@Table(name = "stored_file")
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor(access = AccessLevel.PRIVATE)
public class StoredFile extends BaseEntity {

  @Column(nullable = false, unique = true, length = 512)
  private String storageKey;

  @Enumerated(EnumType.STRING)
  @Column(nullable = false, length = 16)
  private StoredFileKind kind;

  @Enumerated(EnumType.STRING)
  @Column(nullable = false, length = 16)
  private StoredFileVisibility visibility;

  @Column(nullable = false)
  private String contentType;

  @Column(nullable = false)
  private long sizeBytes;

  @Column(nullable = false, length = 64)
  private String sha256;

  private Integer width;

  private Integer height;

  private String originalFilename;
}
