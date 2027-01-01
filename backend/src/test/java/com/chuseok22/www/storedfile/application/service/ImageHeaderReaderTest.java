package com.chuseok22.www.storedfile.application.service;

import static org.assertj.core.api.Assertions.assertThat;

import com.chuseok22.www.storedfile.core.type.ImageFormat;
import com.chuseok22.www.storedfile.core.type.ImageHeader;
import java.awt.image.BufferedImage;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.Arrays;
import java.util.Base64;
import javax.imageio.ImageIO;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;

class ImageHeaderReaderTest {

  private static final String LOSSY_WEBP =
      "UklGRjgAAABXRUJQVlA4ICwAAADwAgCdASolABUAP83m7XA/uDIrJWgD8DmJZwAAKUNt8AD+y6v+6WEN1igAAA==";
  private static final String LOSSLESS_WEBP = "UklGRh4AAABXRUJQVlA4TBEAAAAvJAAFAAdQjyJXq/+BiOh/AAA=";
  private static final String EXTENDED_WEBP =
      "UklGRlwAAABXRUJQVlA4WAoAAAAQAAAAJAAAFAAAQUxQSAoAAAABB1C8iAhERP8DVlA4ICwAAADwAgCdASolABUAP83m7XA/"
          + "uDIrJWgD8DmJZwAAKUNt8AD+y6v+6WEN1igAAA==";

  private final ImageHeaderReader reader = new ImageHeaderReader();

  @Test
  void png_readsFormatAndSize() throws IOException {
    assertThat(reader.read(encode("png"))).contains(new ImageHeader(ImageFormat.PNG, 37, 21));
  }

  @Test
  void jpeg_readsFormatAndSize() throws IOException {
    assertThat(reader.read(encode("jpg"))).contains(new ImageHeader(ImageFormat.JPEG, 37, 21));
  }

  @ParameterizedTest
  @ValueSource(strings = {LOSSY_WEBP, LOSSLESS_WEBP, EXTENDED_WEBP})
  void webp_readsFormatAndSize(String base64) {
    assertThat(reader.read(Base64.getDecoder().decode(base64))).contains(new ImageHeader(ImageFormat.WEBP, 37, 21));
  }

  @ParameterizedTest
  @ValueSource(strings = {"", "a", "<svg xmlns=\"http://www.w3.org/2000/svg\"/>", "GIF89a-not-supported",
      "RIFF0000WAVEfmt 00000000000000000000", "<html><script>alert(1)</script></html>"})
  void otherContent_isRejected(String content) {
    assertThat(reader.read(content.getBytes(StandardCharsets.UTF_8))).isEmpty();
  }

  @Test
  void headerCutInTheMiddle_isRejected() throws IOException {
    assertThat(reader.read(Arrays.copyOf(encode("png"), 20))).isEmpty();
    assertThat(reader.read(Arrays.copyOf(encode("jpg"), 30))).isEmpty();
    assertThat(reader.read(Arrays.copyOf(Base64.getDecoder().decode(EXTENDED_WEBP), 26))).isEmpty();
  }

  private byte[] encode(String format) throws IOException {
    ByteArrayOutputStream output = new ByteArrayOutputStream();
    ImageIO.write(new BufferedImage(37, 21, BufferedImage.TYPE_INT_RGB), format, output);
    return output.toByteArray();
  }
}
