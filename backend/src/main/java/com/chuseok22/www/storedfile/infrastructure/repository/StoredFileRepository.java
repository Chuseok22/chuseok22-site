package com.chuseok22.www.storedfile.infrastructure.repository;

import com.chuseok22.www.storedfile.infrastructure.entity.StoredFile;
import java.util.Collection;
import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StoredFileRepository extends JpaRepository<StoredFile, UUID> {

  List<StoredFile> findAllByIdInOrderByCreatedAtDesc(Collection<UUID> ids);
}
