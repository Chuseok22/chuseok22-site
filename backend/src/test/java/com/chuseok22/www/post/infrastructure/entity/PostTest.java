package com.chuseok22.www.post.infrastructure.entity;

import static org.assertj.core.api.Assertions.assertThat;

import com.chuseok22.www.post.core.constant.PostStatus;
import java.time.Instant;
import org.junit.jupiter.api.Test;

class PostTest {

  private static final Instant NOW = Instant.parse("2027-01-02T00:00:00Z");
  private static final Instant LATER = NOW.plusSeconds(3600);
  private static final Instant PAST = Instant.parse("2026-07-10T00:00:00Z");

  private final Post post = new Post();

  @Test
  void draft_hasNoPublishedAt() {
    post.updatePublication(false, null, NOW);

    assertThat(post.getPublishedAt()).isNull();
    assertThat(post.statusAt(NOW)).isEqualTo(PostStatus.DRAFT);
  }

  @Test
  void firstPublication_isKeptAfterward() {
    post.updatePublication(true, null, NOW);
    post.updatePublication(true, null, LATER);
    assertThat(post.getPublishedAt()).isEqualTo(NOW);

    post.updatePublication(false, null, LATER);
    assertThat(post.statusAt(LATER)).isEqualTo(PostStatus.DRAFT);

    post.updatePublication(true, null, LATER);
    assertThat(post.getPublishedAt()).isEqualTo(NOW);
  }

  @Test
  void requestedTime_replacesPublishedAt() {
    post.updatePublication(true, null, NOW);
    post.updatePublication(true, PAST, NOW);

    assertThat(post.getPublishedAt()).isEqualTo(PAST);
    assertThat(post.statusAt(NOW)).isEqualTo(PostStatus.PUBLISHED);
  }

  @Test
  void futureTime_isScheduledUntilItComes() {
    post.updatePublication(true, LATER, NOW);

    assertThat(post.statusAt(NOW)).isEqualTo(PostStatus.SCHEDULED);
    assertThat(post.statusAt(LATER.minusNanos(1))).isEqualTo(PostStatus.SCHEDULED);
    assertThat(post.statusAt(LATER)).isEqualTo(PostStatus.PUBLISHED);
  }
}
