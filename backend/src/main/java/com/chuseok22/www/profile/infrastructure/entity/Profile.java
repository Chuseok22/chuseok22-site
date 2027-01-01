package com.chuseok22.www.profile.infrastructure.entity;

import com.chuseok22.www.common.infrastructure.persistence.BaseEntity;
import com.chuseok22.www.storedfile.infrastructure.entity.StoredFile;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@Entity
@Table(name = "profile")
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor(access = AccessLevel.PRIVATE)
public class Profile extends BaseEntity {

  @Column(nullable = false, length = 50)
  private String name;

  @Column(nullable = false, length = 100)
  private String englishName;

  @Column(nullable = false, length = 100)
  private String role;

  @Column(nullable = false, length = 200)
  private String introLineFirst;

  @Column(nullable = false, length = 200)
  private String introLineSecond;

  private String email;

  @Column(length = 500)
  private String githubUrl;

  @Column(length = 500)
  private String linkedinUrl;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "avatar_file_id")
  private StoredFile avatarFile;

  public void update(String name, String englishName, String role, String introLineFirst, String introLineSecond,
      String email, String githubUrl, String linkedinUrl, StoredFile avatarFile) {
    this.name = name;
    this.englishName = englishName;
    this.role = role;
    this.introLineFirst = introLineFirst;
    this.introLineSecond = introLineSecond;
    this.email = email;
    this.githubUrl = githubUrl;
    this.linkedinUrl = linkedinUrl;
    this.avatarFile = avatarFile;
  }
}
