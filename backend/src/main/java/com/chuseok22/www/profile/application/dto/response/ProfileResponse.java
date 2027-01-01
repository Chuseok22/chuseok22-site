package com.chuseok22.www.profile.application.dto.response;

import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.List;
import java.util.UUID;

public record ProfileResponse(
    String name,
    String englishName,
    String role,
    List<String> introLines,
    // 사진이 없어도 키는 항상 내려가야 프론트 타입과 모양이 같다
    @JsonInclude(JsonInclude.Include.ALWAYS) String avatarUrl,
    // 편집 화면이 저장할 때 그대로 돌려보내야 사진이 유지된다
    @JsonInclude(JsonInclude.Include.ALWAYS) UUID avatarFileId,
    @JsonInclude(JsonInclude.Include.NON_NULL) String email,
    @JsonInclude(JsonInclude.Include.NON_NULL) String githubUrl,
    @JsonInclude(JsonInclude.Include.NON_NULL) String linkedinUrl
) {
}
