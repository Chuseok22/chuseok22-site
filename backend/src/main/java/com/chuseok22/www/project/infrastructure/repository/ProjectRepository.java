package com.chuseok22.www.project.infrastructure.repository;

import com.chuseok22.www.project.infrastructure.entity.Project;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProjectRepository extends JpaRepository<Project, UUID> {

  @EntityGraph(attributePaths = {"slides", "slides.storedFile"})
  List<Project> findAllByOrderBySortOrder();

  Optional<Project> findBySlug(String slug);
}
