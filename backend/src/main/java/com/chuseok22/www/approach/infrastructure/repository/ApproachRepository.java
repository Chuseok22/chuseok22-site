package com.chuseok22.www.approach.infrastructure.repository;

import com.chuseok22.www.approach.infrastructure.entity.Approach;
import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ApproachRepository extends JpaRepository<Approach, UUID> {

  List<Approach> findAllByOrderBySortOrder();
}
