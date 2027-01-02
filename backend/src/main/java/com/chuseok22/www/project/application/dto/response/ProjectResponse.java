package com.chuseok22.www.project.application.dto.response;

import com.chuseok22.www.common.core.type.RichText;
import com.chuseok22.www.project.core.type.LabeledValue;
import com.chuseok22.www.project.core.type.ProjectLink;
import com.chuseok22.www.project.core.type.ProjectPanel;
import com.chuseok22.www.project.core.type.TechGroup;
import com.chuseok22.www.storedfile.application.dto.response.StoredImageResponse;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.List;
import java.util.UUID;

public record ProjectResponse(
    UUID id,
    String slug,
    String kicker,
    String title,
    String englishName,
    String summary,
    String role,
    String achievement,
    String workTitle,
    List<String> workItems,
    List<RichText> paragraphs,
    List<LabeledValue> facts,
    List<ProjectLink> links,
    List<TechGroup> techGroups,
    List<ProjectSlideResponse> slides,
    @JsonInclude(JsonInclude.Include.NON_NULL) ProjectPanel panel,
    String content,
    // 상세 글이 media:<파일 id>로 가리키는 이미지
    List<StoredImageResponse> contentImages
) {
}
