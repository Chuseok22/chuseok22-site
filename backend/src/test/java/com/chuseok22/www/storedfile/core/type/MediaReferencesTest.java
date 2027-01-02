package com.chuseok22.www.storedfile.core.type;

import static org.assertj.core.api.Assertions.assertThat;

import java.util.UUID;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;

class MediaReferencesTest {

  private static final UUID FIRST = UUID.fromString("0190a5d2-1c3b-7def-8abc-0123456789ab");
  private static final UUID SECOND = UUID.fromString("0190a5d2-1c3b-7def-8abc-ba9876543210");

  @Test
  void everyMarkdownForm_isFoundOnce() {
    String content = """
        ![그림](media:%1$s "제목") 같은 그림 ![다시](<media:%1$s>)
        ![참조][figure]

        [figure]: media:%2$s
        """.formatted(FIRST, SECOND);

    assertThat(MediaReferences.findFileIds(content)).containsExactlyInAnyOrder(FIRST, SECOND);
  }

  @Test
  void upperCase_isFound() {
    assertThat(MediaReferences.findFileIds("![](media:" + FIRST.toString().toUpperCase() + ")")).containsExactly(FIRST);
  }

  @Test
  void referenceInsideCode_isFound() {
    assertThat(MediaReferences.findFileIds("```md\n![](media:" + FIRST + ")\n```")).containsExactly(FIRST);
  }

  @ParameterizedTest
  @ValueSource(strings = {
      "",
      "0190a5d2-1c3b-7def-8abc-0123456789ab",
      "![](media:<파일 id>)",
      "![](media:0190a5d2-1c3b-7def-8abc)",
      "![](media:0190a5d2-1c3b-7def-8abc-0123456789abcd)",
      "![](multimedia:0190a5d2-1c3b-7def-8abc-0123456789ab)",
      "![](https://example.com/0190a5d2-1c3b-7def-8abc-0123456789ab.png)"
  })
  void otherText_isIgnored(String content) {
    assertThat(MediaReferences.findFileIds(content)).isEmpty();
  }
}
