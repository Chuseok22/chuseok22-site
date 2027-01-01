package com.chuseok22.www.career.infrastructure.entity;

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
@Table(name = "career")
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Career extends SortableEntity {

  @Column(nullable = false, length = 100)
  private String organization;

  @Column(nullable = false, length = 100)
  private String role;

  @Column(nullable = false, length = 100)
  private String employer;

  @Column(nullable = false, length = 50)
  private String period;

  @OneToMany(cascade = CascadeType.ALL, orphanRemoval = true)
  @JoinColumn(name = "career_id", nullable = false, updatable = false)
  @OrderBy("sortOrder")
  private List<CareerFeature> features = new ArrayList<>();

  @Builder
  private Career(
      int sortOrder, String organization, String role, String employer, String period, List<CareerFeature> features) {
    super(sortOrder);
    this.organization = organization;
    this.role = role;
    this.employer = employer;
    this.period = period;
    this.features.addAll(features);
  }

  // 한 일은 따로 고치지 않고 통째로 바꾼다. 빠진 것은 orphanRemoval이 지운다
  public void update(String organization, String role, String employer, String period, List<CareerFeature> features) {
    this.organization = organization;
    this.role = role;
    this.employer = employer;
    this.period = period;
    this.features.clear();
    this.features.addAll(features);
  }
}
