package com.chuseok22.www.post.infrastructure.repository;

import com.chuseok22.www.post.infrastructure.entity.PostCategory;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PostCategoryRepository extends JpaRepository<PostCategory, UUID> {

  List<PostCategory> findAllByOrderBySortOrder();

  Optional<PostCategory> findByNameIgnoreCase(String name);

  Optional<PostCategory> findBySlug(String slug);
}
