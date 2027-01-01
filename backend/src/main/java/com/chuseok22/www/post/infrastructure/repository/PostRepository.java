package com.chuseok22.www.post.infrastructure.repository;

import com.chuseok22.www.post.infrastructure.entity.Post;
import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;

public interface PostRepository extends JpaRepository<Post, UUID>, JpaSpecificationExecutor<Post> {

  @Override
  @EntityGraph(attributePaths = {"category", "coverImage"})
  Page<Post> findAll(Specification<Post> specification, Pageable pageable);

  Optional<Post> findBySlug(String slug);

  boolean existsByCategoryId(UUID categoryId);

  @Query("""
      select new com.chuseok22.www.post.infrastructure.repository.CategoryPostCount(p.category.id, count(p))
      from Post p
      group by p.category.id
      """)
  List<CategoryPostCount> countByCategory();

  @Query("""
      select new com.chuseok22.www.post.infrastructure.repository.CategoryPostCount(p.category.id, count(p))
      from Post p
      where p.published = true and p.publishedAt <= :now
      group by p.category.id
      """)
  List<CategoryPostCount> countPublishedByCategory(Instant now);
}
