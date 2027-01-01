package com.chuseok22.www.timeline.infrastructure.repository;

import com.chuseok22.www.timeline.infrastructure.entity.TimelineSetting;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TimelineSettingRepository extends JpaRepository<TimelineSetting, UUID> {

  Optional<TimelineSetting> findFirstBy();
}
