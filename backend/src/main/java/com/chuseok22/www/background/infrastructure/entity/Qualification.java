package com.chuseok22.www.background.infrastructure.entity;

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
@Table(name = "qualification")
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Qualification extends SortableEntity {

  @Column(nullable = false, length = 100)
  private String name;

  @Column(nullable = false, length = 200)
  private String description;

  @Column(nullable = false, length = 100)
  private String issuer;

  @Column(nullable = false, length = 50)
  private String date;

  @Builder
  private Qualification(int sortOrder, String name, String description, String issuer, String date) {
    super(sortOrder);
    this.name = name;
    this.description = description;
    this.issuer = issuer;
    this.date = date;
  }

  public void update(String name, String description, String issuer, String date) {
    this.name = name;
    this.description = description;
    this.issuer = issuer;
    this.date = date;
  }
}
