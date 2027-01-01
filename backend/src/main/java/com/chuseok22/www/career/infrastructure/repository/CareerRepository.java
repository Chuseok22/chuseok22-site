package com.chuseok22.www.career.infrastructure.repository;

import com.chuseok22.www.career.infrastructure.entity.Career;
import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CareerRepository extends JpaRepository<Career, UUID> {

  @EntityGraph(attributePaths = "features")
  List<Career> findAllByOrderBySortOrder();
}
