package com.chuseok22.www.project.infrastructure.entity;

import com.chuseok22.www.common.core.type.RichText;
import com.chuseok22.www.common.infrastructure.persistence.SortableEntity;
import com.chuseok22.www.project.core.type.DetailGroup;
import com.chuseok22.www.project.core.type.LabeledValue;
import com.chuseok22.www.project.core.type.ProjectLink;
import com.chuseok22.www.project.core.type.ProjectPanel;
import com.chuseok22.www.project.core.type.TechGroup;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OrderBy;
import jakarta.persistence.Table;
import java.util.ArrayList;
import java.util.List;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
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

  @JdbcTypeCode(SqlTypes.JSON)
  @Column(nullable = false)
  private List<DetailGroup> detailGroups;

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
      List<DetailGroup> detailGroups,
      List<ProjectSlide> slides) {
    super(sortOrder);
    update(
        slug, kicker, title, englishName, summary, role, achievement, workTitle, workItems,
        paragraphs, facts, links, techGroups, panel, detailGroups, slides);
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
      List<DetailGroup> detailGroups,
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
    this.detailGroups = detailGroups;
    this.slides.clear();
    this.slides.addAll(slides);
  }
}
