package com.chuseok22.www.post.infrastructure.repository;

import com.chuseok22.www.post.core.constant.PostStatus;
import com.chuseok22.www.post.infrastructure.entity.Post;
import com.chuseok22.www.post.infrastructure.entity.PostTag;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Expression;
import jakarta.persistence.criteria.Join;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import jakarta.persistence.criteria.Subquery;
import java.time.Instant;
import java.util.Locale;
import java.util.function.Function;
import lombok.AccessLevel;
import lombok.NoArgsConstructor;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.data.jpa.repository.query.EscapeCharacter;

@NoArgsConstructor(access = AccessLevel.PRIVATE)
public final class PostSpecifications {

  /** {@link Post#statusAt}와 같은 규칙이다. */
  public static Specification<Post> hasStatus(PostStatus status, Instant now) {
    return (root, query, builder) -> {
      Predicate published = builder.isTrue(root.get("published"));
      Expression<Instant> publishedAt = root.get("publishedAt");
      return switch (status) {
        case DRAFT -> builder.not(published);
        case SCHEDULED -> builder.and(published, builder.greaterThan(publishedAt, now));
        case PUBLISHED -> builder.and(published, builder.lessThanOrEqualTo(publishedAt, now));
      };
    };
  }

  public static Specification<Post> inCategory(String categorySlug) {
    return (root, query, builder) -> builder.equal(root.get("category").get("slug"), categorySlug);
  }

  public static Specification<Post> hasTag(String tagName) {
    return (root, query, builder) ->
        existsTag(root, query, builder, tag -> builder.equal(tag.get("nameKey"), PostTag.keyOf(tagName)));
  }

  /** 제목, 요약, 태그에서 찾는다. */
  public static Specification<Post> containsKeyword(String keyword) {
    EscapeCharacter escape = EscapeCharacter.DEFAULT;
    String pattern = "%" + escape.escape(keyword.strip().toLowerCase(Locale.ROOT)) + "%";
    return (root, query, builder) -> builder.or(
        builder.like(builder.lower(root.get("title")), pattern, escape.getEscapeCharacter()),
        builder.like(builder.lower(root.get("summary")), pattern, escape.getEscapeCharacter()),
        existsTag(root, query, builder,
            tag -> builder.like(tag.get("nameKey"), pattern, escape.getEscapeCharacter())));
  }

  // 바로 조인하면 태그 수만큼 글이 겹쳐 나와 페이지 수가 틀어진다
  private static Predicate existsTag(
      Root<Post> root,
      CriteriaQuery<?> query,
      CriteriaBuilder builder,
      Function<Join<Post, PostTag>, Predicate> condition) {
    Subquery<Integer> subquery = query.subquery(Integer.class);
    Join<Post, PostTag> tag = subquery.correlate(root).join("tags");
    return builder.exists(subquery.select(builder.literal(1)).where(condition.apply(tag)));
  }
}
