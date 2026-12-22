package com.chuseok22.www.auth.infrastructure.repository;

import com.chuseok22.www.auth.infrastructure.entity.RefreshToken;
import java.time.Instant;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface RefreshTokenRepository extends JpaRepository<RefreshToken, UUID> {

  Optional<RefreshToken> findByTokenHash(String tokenHash);

  // 읽고 나서 쓰면 동시 요청 둘이 모두 통과하므로, 조건을 건 갱신의 영향 행 수로 회전 성공을 판정한다.
  // 이어서 행을 다시 읽을 때 갱신 전 상태가 캐시에서 나오지 않도록 영속성 컨텍스트를 비운다.
  @Modifying(flushAutomatically = true, clearAutomatically = true)
  @Query("update RefreshToken t set t.rotatedAt = :now where t.tokenHash = :tokenHash "
      + "and t.rotatedAt is null and t.revokedAt is null and t.expiresAt > :now")
  int markRotated(@Param("tokenHash") String tokenHash, @Param("now") Instant now);

  @Modifying(flushAutomatically = true, clearAutomatically = true)
  @Query("update RefreshToken t set t.revokedAt = :now where t.familyId = :familyId and t.revokedAt is null")
  int revokeFamily(@Param("familyId") UUID familyId, @Param("now") Instant now);
}
