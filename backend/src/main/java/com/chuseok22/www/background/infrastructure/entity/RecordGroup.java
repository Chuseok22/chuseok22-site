package com.chuseok22.www.background.infrastructure.entity;

import com.chuseok22.www.common.infrastructure.persistence.SortableEntity;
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

@Getter
@Entity
@Table(name = "record_group")
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class RecordGroup extends SortableEntity {

  @Column(nullable = false, length = 100)
  private String title;

  @OneToMany(cascade = CascadeType.ALL, orphanRemoval = true)
  @JoinColumn(name = "group_id", nullable = false, updatable = false)
  @OrderBy("sortOrder")
  private List<RecordRow> rows = new ArrayList<>();

  @Builder
  private RecordGroup(int sortOrder, String title, List<RecordRow> rows) {
    super(sortOrder);
    this.title = title;
    this.rows.addAll(rows);
  }

  // 줄은 따로 고치지 않고 통째로 바꾼다. 빠진 줄은 orphanRemoval이 지운다
  public void update(String title, List<RecordRow> rows) {
    this.title = title;
    this.rows.clear();
    this.rows.addAll(rows);
  }
}
