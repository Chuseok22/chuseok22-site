package com.chuseok22.www.project.core.type;

import com.fasterxml.jackson.annotation.JsonSubTypes;
import com.fasterxml.jackson.annotation.JsonTypeInfo;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.util.List;

// 첫 화면 캡처가 준비되기 전에 그 자리에 보여 주는 요약. JSON의 kind가 모양을 정한다
@JsonTypeInfo(use = JsonTypeInfo.Id.NAME, property = "kind")
@JsonSubTypes({
    @JsonSubTypes.Type(value = ProjectPanel.Scope.class, name = "scope"),
    @JsonSubTypes.Type(value = ProjectPanel.Figures.class, name = "figures")
})
public sealed interface ProjectPanel {

  record Scope(
      @NotBlank(message = "요약 패널의 제목을 입력해 주세요")
      @Size(max = 100, message = "요약 패널의 제목은 100자 이하로 입력해 주세요")
      String title,

      @NotEmpty(message = "요약 패널의 항목을 하나 이상 입력해 주세요")
      List<@NotNull(message = "요약 패널의 항목을 입력해 주세요") @Valid LabeledValue> rows
  ) implements ProjectPanel {
  }

  record Figures(
      @NotBlank(message = "요약 패널의 제목을 입력해 주세요")
      @Size(max = 100, message = "요약 패널의 제목은 100자 이하로 입력해 주세요")
      String title,

      @NotEmpty(message = "요약 패널의 숫자를 하나 이상 입력해 주세요")
      List<@NotNull(message = "요약 패널의 숫자를 입력해 주세요") @Valid LabeledValue> figures
  ) implements ProjectPanel {
  }
}
