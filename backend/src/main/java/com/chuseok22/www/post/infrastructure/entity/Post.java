package com.chuseok22.www.post.infrastructure.entity;

import com.chuseok22.www.common.infrastructure.persistence.BaseEntity;
import com.chuseok22.www.post.core.constant.PostStatus;
import com.chuseok22.www.post.core.type.PostThumbnail;
import com.chuseok22.www.storedfile.infrastructure.entity.StoredFile;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import java.time.Instant;
import java.util.Collection;
import java.util.HashSet;
import java.util.Set;
import lombok.Getter;
import org.hibernate.annotations.BatchSize;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

@Getter
@Entity
@Table(name = "post")
public class Post extends BaseEntity {

  @Column(nullable = false, unique = true, length = 100)
  private String slug;

  @Column(nullable = false, length = 200)
  private String title;

  @Column(nullable = false, length = 300)
  private String summary;

  @Column(nullable = false, columnDefinition = "text")
  private String content;

  @ManyToOne(fetch = FetchType.LAZY, optional = false)
  @JoinColumn(name = "category_id", nullable = false)
  private PostCategory category;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "cover_image_id")
  private StoredFile coverImage;

  @JdbcTypeCode(SqlTypes.JSON)
  private PostThumbnail thumbnail;

  @Column(nullable = false)
  private boolean published;

  private Instant publishedAt;

  // 목록에서 글마다 따로 조회하지 않고 한 번에 가져온다
  @BatchSize(size = 100)
  @ManyToMany
  @JoinTable(
      name = "post_tag_mapping",
      joinColumns = @JoinColumn(name = "post_id"),
      inverseJoinColumns = @JoinColumn(name = "post_tag_id"))
  private Set<PostTag> tags = new HashSet<>();

  @ManyToMany
  @JoinTable(
      name = "post_content_image",
      joinColumns = @JoinColumn(name = "post_id"),
      inverseJoinColumns = @JoinColumn(name = "stored_file_id"))
  private Set<StoredFile> contentImages = new HashSet<>();

  public void update(
      String slug,
      String title,
      String summary,
      PostCategory category,
      Collection<PostTag> tags,
      StoredFile coverImage,
      PostThumbnail thumbnail) {
    this.slug = slug;
    this.title = title;
    this.summary = summary;
    this.category = category;
    this.coverImage = coverImage;
    this.thumbnail = thumbnail;
    this.tags.clear();
    this.tags.addAll(tags);
  }

  public void updateContent(String content, Collection<StoredFile> contentImages) {
    this.content = content;
    this.contentImages.clear();
    this.contentImages.addAll(contentImages);
  }

  /** 공개 시각은 지정하면 그 값으로 바꾸고, 지정하지 않으면 처음 공개할 때만 채운 뒤 초안으로 되돌려도 유지한다. */
  public void updatePublication(boolean published, Instant requestedPublishedAt, Instant now) {
    this.published = published;
    if (requestedPublishedAt != null) {
      this.publishedAt = requestedPublishedAt;
    } else if (published && publishedAt == null) {
      this.publishedAt = now;
    }
  }

  public PostStatus statusAt(Instant now) {
    if (!published) {
      return PostStatus.DRAFT;
    }
    return publishedAt.isAfter(now) ? PostStatus.SCHEDULED : PostStatus.PUBLISHED;
  }
}
