package com.chuseok22.www.project.infrastructure.entity;

import com.chuseok22.www.common.infrastructure.persistence.SortableEntity;
import com.chuseok22.www.storedfile.infrastructure.entity.StoredFile;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Entity
@Table(name = "project_slide")
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class ProjectSlide extends SortableEntity {

  @Column(nullable = false, length = 200)
  private String caption;

  @Column(nullable = false, length = 300)
  private String alt;

  // 캡처가 준비되기 전에는 null이다
  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "stored_file_id")
  private StoredFile storedFile;

  @Builder
  private ProjectSlide(int sortOrder, String caption, String alt, StoredFile storedFile) {
    super(sortOrder);
    this.caption = caption;
    this.alt = alt;
    this.storedFile = storedFile;
  }
}
