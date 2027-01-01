package com.chuseok22.www.project.application.dto.request;

import com.chuseok22.www.common.core.type.RichText;
import com.chuseok22.www.project.core.type.DetailGroup;
import com.chuseok22.www.project.core.type.LabeledValue;
import com.chuseok22.www.project.core.type.ProjectLink;
import com.chuseok22.www.project.core.type.ProjectPanel;
import com.chuseok22.www.project.core.type.TechGroup;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.util.List;

public record ProjectSaveRequest(
    @NotBlank(message = "프로젝트의 분류를 입력해 주세요")
    @Size(max = 100, message = "프로젝트의 분류는 100자 이하로 입력해 주세요")
    String kicker,

    @NotBlank(message = "프로젝트의 제목을 입력해 주세요")
    @Size(max = 200, message = "프로젝트의 제목은 200자 이하로 입력해 주세요")
    String title,

    @NotEmpty(message = "본문을 입력해 주세요")
    List<@NotNull(message = "본문을 입력해 주세요") @Valid RichText> paragraphs,

    @NotNull(message = "사실 목록이 필요합니다")
    List<@NotNull(message = "사실을 입력해 주세요") @Valid LabeledValue> facts,

    @NotNull(message = "링크 목록이 필요합니다")
    List<@NotNull(message = "링크를 입력해 주세요") @Valid ProjectLink> links,

    @NotNull(message = "기술 스택 목록이 필요합니다")
    List<@NotNull(message = "기술 묶음을 입력해 주세요") @Valid TechGroup> techGroups,

    @NotNull(message = "화면 캡처 목록이 필요합니다")
    List<@NotNull(message = "화면 캡처를 입력해 주세요") @Valid ProjectSlideRequest> slides,

    // 비우면 요약 패널이 없다
    @Valid
    ProjectPanel panel,

    @NotNull(message = "상세 내용 목록이 필요합니다")
    List<@NotNull(message = "상세 묶음을 입력해 주세요") @Valid DetailGroup> detailGroups
) {
}
