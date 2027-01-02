package com.chuseok22.www.project.infrastructure.entity;

import com.chuseok22.www.common.core.type.RichText;
import com.chuseok22.www.common.infrastructure.persistence.SortableEntity;
import com.chuseok22.www.project.core.type.LabeledValue;
import com.chuseok22.www.project.core.type.ProjectLink;
import com.chuseok22.www.project.core.type.ProjectPanel;
import com.chuseok22.www.project.core.type.TechGroup;
import com.chuseok22.www.storedfile.infrastructure.entity.StoredFile;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OrderBy;
import jakarta.persistence.Table;
import java.util.ArrayList;
import java.util.Collection;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.BatchSize;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

@Getter
@Entity
@Table(name = "project")
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Project extends SortableEntity {

  @Column(nullable = false, unique = true, length = 100)
  private String slug;

  @Column(nullable = false, length = 100)
  private String kicker;

  @Column(nullable = false, length = 200)
  private String title;

  @Column(length = 100)
  private String englishName;

  // summary, role, workTitle, workItems는 이 항목이 생기기 전에 저장한 프로젝트에서만 비어 있다
  @Column(nullable = false, length = 200)
  private String summary;

  @Column(nullable = false, length = 100)
  private String role;

  @Column(length = 200)
  private String achievement;

  @Column(nullable = false, length = 100)
  private String workTitle;

  @JdbcTypeCode(SqlTypes.JSON)
  @Column(nullable = false)
  private List<String> workItems;

  @JdbcTypeCode(SqlTypes.JSON)
  @Column(nullable = false)
  private List<RichText> paragraphs;

  @JdbcTypeCode(SqlTypes.JSON)
  @Column(nullable = false)
  private List<LabeledValue> facts;

  @JdbcTypeCode(SqlTypes.JSON)
  @Column(nullable = false)
  private List<ProjectLink> links;

  @JdbcTypeCode(SqlTypes.JSON)
  @Column(nullable = false)
  private List<TechGroup> techGroups;

  @JdbcTypeCode(SqlTypes.JSON)
  private ProjectPanel panel;

  // 상세 화면의 이야기. 마크다운이고, 아직 쓰지 않았으면 빈 글이다
  @Column(nullable = false, columnDefinition = "text")
  private String content;

  // 목록에서 프로젝트마다 따로 조회하지 않고 한 번에 가져온다
  @BatchSize(size = 100)
  @ManyToMany
  @JoinTable(
      name = "project_content_image",
      joinColumns = @JoinColumn(name = "project_id"),
      inverseJoinColumns = @JoinColumn(name = "stored_file_id"))
  private Set<StoredFile> contentImages = new HashSet<>();

  @OneToMany(cascade = CascadeType.ALL, orphanRemoval = true)
  @JoinColumn(name = "project_id", nullable = false, updatable = false)
  @OrderBy("sortOrder")
  private List<ProjectSlide> slides = new ArrayList<>();

  @Builder
  private Project(
      int sortOrder,
      String slug,
      String kicker,
      String title,
      String englishName,
      String summary,
      String role,
      String achievement,
      String workTitle,
      List<String> workItems,
      List<RichText> paragraphs,
      List<LabeledValue> facts,
      List<ProjectLink> links,
      List<TechGroup> techGroups,
      ProjectPanel panel,
      String content,
      Collection<StoredFile> contentImages,
      List<ProjectSlide> slides) {
    super(sortOrder);
    update(
        slug, kicker, title, englishName, summary, role, achievement, workTitle, workItems,
        paragraphs, facts, links, techGroups, panel, content, contentImages, slides);
  }

  // 화면 캡처는 따로 고치지 않고 통째로 바꾼다. 빠진 것은 orphanRemoval이 지운다
  public void update(
      String slug,
      String kicker,
      String title,
      String englishName,
      String summary,
      String role,
      String achievement,
      String workTitle,
      List<String> workItems,
      List<RichText> paragraphs,
      List<LabeledValue> facts,
      List<ProjectLink> links,
      List<TechGroup> techGroups,
      ProjectPanel panel,
      String content,
      Collection<StoredFile> contentImages,
      List<ProjectSlide> slides) {
    this.slug = slug;
    this.kicker = kicker;
    this.title = title;
    this.englishName = englishName;
    this.summary = summary;
    this.role = role;
    this.achievement = achievement;
    this.workTitle = workTitle;
    this.workItems = workItems;
    this.paragraphs = paragraphs;
    this.facts = facts;
    this.links = links;
    this.techGroups = techGroups;
    this.panel = panel;
    this.content = content;
    this.contentImages.clear();
    this.contentImages.addAll(contentImages);
    this.slides.clear();
    this.slides.addAll(slides);
  }
}
