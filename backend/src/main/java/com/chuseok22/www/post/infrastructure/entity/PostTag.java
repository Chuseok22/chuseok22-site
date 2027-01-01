package com.chuseok22.www.post.infrastructure.entity;

import com.chuseok22.www.common.infrastructure.persistence.BaseEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import java.util.Locale;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Entity
@Table(name = "post_tag")
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class PostTag extends BaseEntity {

  @Column(nullable = false, length = 50)
  private String name;

  @Column(nullable = false, unique = true, length = 150)
  private String nameKey;

  public PostTag(String name) {
    this.name = name.strip();
    this.nameKey = keyOf(name);
  }

  /** 대소문자와 앞뒤 공백만 다른 이름은 같은 태그다. */
  public static String keyOf(String name) {
    return name.strip().toLowerCase(Locale.ROOT);
  }
}
