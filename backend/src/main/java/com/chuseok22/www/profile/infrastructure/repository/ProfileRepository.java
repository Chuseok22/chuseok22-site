package com.chuseok22.www.profile.infrastructure.repository;

import com.chuseok22.www.profile.infrastructure.entity.Profile;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProfileRepository extends JpaRepository<Profile, UUID> {

  Optional<Profile> findFirstBy();
}
