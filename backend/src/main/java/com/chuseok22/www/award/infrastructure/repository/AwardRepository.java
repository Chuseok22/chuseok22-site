package com.chuseok22.www.award.infrastructure.repository;

import com.chuseok22.www.award.infrastructure.entity.Award;
import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AwardRepository extends JpaRepository<Award, UUID> {

  List<Award> findAllByOrderBySortOrder();
}
