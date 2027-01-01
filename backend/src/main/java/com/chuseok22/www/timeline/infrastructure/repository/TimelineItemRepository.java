package com.chuseok22.www.timeline.infrastructure.repository;

import com.chuseok22.www.timeline.infrastructure.entity.TimelineItem;
import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TimelineItemRepository extends JpaRepository<TimelineItem, UUID> {

  List<TimelineItem> findAllByOrderBySortOrder();
}
