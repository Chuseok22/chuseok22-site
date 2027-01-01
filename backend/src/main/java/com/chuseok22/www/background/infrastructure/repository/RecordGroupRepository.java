package com.chuseok22.www.background.infrastructure.repository;

import com.chuseok22.www.background.infrastructure.entity.RecordGroup;
import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RecordGroupRepository extends JpaRepository<RecordGroup, UUID> {

  @EntityGraph(attributePaths = "rows")
  List<RecordGroup> findAllByOrderBySortOrder();
}
