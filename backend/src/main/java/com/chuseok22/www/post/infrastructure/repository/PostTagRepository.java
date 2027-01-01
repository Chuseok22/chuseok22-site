package com.chuseok22.www.post.infrastructure.repository;

import com.chuseok22.www.post.infrastructure.entity.PostTag;
import java.util.Collection;
import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

public interface PostTagRepository extends JpaRepository<PostTag, UUID> {

  List<PostTag> findAllByNameKeyIn(Collection<String> nameKeys);

  // 글에서 모두 빠진 태그가 남으면 처음 쓴 대소문자를 고칠 방법이 없다
  @Modifying(flushAutomatically = true)
  @Query("delete from PostTag t where not exists (select 1 from Post p join p.tags used where used.id = t.id)")
  void deleteUnused();
}
