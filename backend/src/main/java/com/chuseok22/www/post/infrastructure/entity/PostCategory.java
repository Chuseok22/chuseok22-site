package com.chuseok22.www.post.infrastructure.entity;

import com.chuseok22.www.common.infrastructure.persistence.SortableEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Entity
@Table(name = "post_category")
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class PostCategory extends SortableEntity {

  @Column(nullable = false, length = 50)
  private String name;

  @Column(nullable = false, unique = true, length = 100)
  private String slug;

  @Builder
  private PostCategory(int sortOrder, String name, String slug) {
    super(sortOrder);
    this.name = name;
    this.slug = slug;
  }

  public void update(String name, String slug) {
    this.name = name;
    this.slug = slug;
  }
}
