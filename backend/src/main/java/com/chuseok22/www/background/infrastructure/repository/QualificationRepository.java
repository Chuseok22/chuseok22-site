package com.chuseok22.www.background.infrastructure.repository;

import com.chuseok22.www.background.infrastructure.entity.Qualification;
import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface QualificationRepository extends JpaRepository<Qualification, UUID> {

  List<Qualification> findAllByOrderBySortOrder();
}
