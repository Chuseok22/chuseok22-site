package com.chuseok22.www.storedfile.application.service;

import static org.assertj.core.api.Assertions.assertThat;

import com.chuseok22.www.storedfile.core.type.ImageFormat;
import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.nio.ByteBuffer;
import java.nio.ByteOrder;
import java.nio.charset.StandardCharsets;
import java.util.Arrays;
import java.util.Base64;
import java.util.zip.CRC32;
import javax.imageio.ImageIO;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.EnumSource;
import org.junit.jupiter.params.provider.ValueSource;

class ImageMetadataRemoverTest {

  private static final String SECRET = "SECRET-LOCATION";
  private static final String COLOR_PROFILE = "COLOR-PROFILE";
  private static final int ROTATED = 6;
  private static final int UPRIGHT = 1;
  private static final byte[] LOSSLESS_WEBP =
      Base64.getDecoder().decode("UklGRh4AAABXRUJQVlA4TBEAAAAvJAAFAAdQjyJXq/+BiOh/AAA=");

  private final ImageMetadataRemover remover = new ImageMetadataRemover();

  @ParameterizedTest
  @EnumSource(ImageFormat.class)
  void metadataAndTrailingData_areRemoved_whileColorProfileStays(ImageFormat format) throws IOException {
    byte[] original = concat(withMetadata(format, ROTATED), SECRET.getBytes(StandardCharsets.US_ASCII));

    String result = text(remover.remove(original, format).orElseThrow());

    assertThat(text(original)).contains(SECRET, COLOR_PROFILE);
    assertThat(result).doesNotContain(SECRET).contains(COLOR_PROFILE);
  }

  @ParameterizedTest
  @EnumSource(ImageFormat.class)
  void rotatedImage_keepsOnlyOrientation(ImageFormat format) throws IOException {
    byte[] result = remover.remove(withMetadata(format, ROTATED), format).orElseThrow();

    assertThat(text(result)).contains(text(exif(ROTATED, "")));
  }

  @ParameterizedTest
  @EnumSource(ImageFormat.class)
  void uprightImage_hasNoExif(ImageFormat format) throws IOException {
    String result = text(remover.remove(withMetadata(format, UPRIGHT), format).orElseThrow());

    assertThat(result).doesNotContain("Exif", "eXIf", "EXIF");
  }

  @ParameterizedTest
  @EnumSource(value = ImageFormat.class, names = {"JPEG", "PNG"})
  void pixels_areUnchanged(ImageFormat format) throws IOException {
    byte[] result = remover.remove(withMetadata(format, ROTATED), format).orElseThrow();

    assertThat(pixels(result)).isEqualTo(pixels(plain(format)));
  }

  @ParameterizedTest
  @EnumSource(ImageFormat.class)
  void cleanImage_isUnchanged(ImageFormat format) throws IOException {
    assertThat(remover.remove(plain(format), format)).contains(plain(format));
  }

  @ParameterizedTest
  @EnumSource(ImageFormat.class)
  void fileCutAnywhere_isRejected(ImageFormat format) throws IOException {
    byte[] original = withMetadata(format, ROTATED);

    for (int length = 0; length < original.length; length++) {
      assertThat(remover.remove(Arrays.copyOf(original, length), format)).as("%d바이트", length).isEmpty();
    }
  }

  @ParameterizedTest
  @ValueSource(ints = {-1, Integer.MIN_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE - 5})
  void impossibleLength_isRejected(int length) throws IOException {
    byte[] png = plain(ImageFormat.PNG);
    ByteBuffer.wrap(png).putInt(8, length);
    byte[] webpFile = LOSSLESS_WEBP.clone();
    ByteBuffer.wrap(webpFile).order(ByteOrder.LITTLE_ENDIAN).putInt(4, length);
    byte[] webpChunk = LOSSLESS_WEBP.clone();
    ByteBuffer.wrap(webpChunk).order(ByteOrder.LITTLE_ENDIAN).putInt(16, length);

    assertThat(remover.remove(png, ImageFormat.PNG)).isEmpty();
    assertThat(remover.remove(webpFile, ImageFormat.WEBP)).isEmpty();
    assertThat(remover.remove(webpChunk, ImageFormat.WEBP)).isEmpty();
  }

  @Test
  void brokenExif_isDropped_andImageIsKept() throws IOException {
    byte[] exif = exif(ROTATED, SECRET);
    // 첫 목록의 위치를 파일 밖으로 보낸다
    ByteBuffer.wrap(exif).putInt(4, Integer.MAX_VALUE);
    byte[] plain = plain(ImageFormat.JPEG);
    byte[] broken = insert(plain, 2, jpegSegment(0xE1, concat("Exif\0\0".getBytes(StandardCharsets.US_ASCII), exif)));

    assertThat(remover.remove(broken, ImageFormat.JPEG)).contains(plain);
  }

  @Test
  void strayBytesBetweenJpegSegments_areSkipped() throws IOException {
    byte[] plain = plain(ImageFormat.JPEG);
    byte[] stray = insert(plain, plain.length - 2, new byte[] {0, 0x11});

    assertThat(pixels(remover.remove(stray, ImageFormat.JPEG).orElseThrow())).isEqualTo(pixels(plain));
  }

  @Test
  void fillByteBeforeRestartMarker_isPartOfScan() throws IOException {
    byte[] plain = plain(ImageFormat.JPEG);
    byte[] restarted = insert(plain, plain.length - 2, new byte[] {(byte) 0xFF, (byte) 0xFF, (byte) 0xD0, 0x11});

    assertThat(remover.remove(restarted, ImageFormat.JPEG)).contains(restarted);
  }

  @Test
  void animatedWebpFrame_keepsOnlyPixels() {
    byte[] frameHeader = new byte[16];
    byte[] pixels = Arrays.copyOfRange(LOSSLESS_WEBP, 12, LOSSLESS_WEBP.length);
    byte[] features = webpChunk("VP8X", new byte[] {0x02, 0, 0, 0, 36, 0, 0, 20, 0, 0});
    byte[] original = riff(concat(features, webpChunk("ANIM", new byte[6]),
        webpChunk("ANMF", concat(frameHeader, pixels, webpChunk("gps ", SECRET.getBytes(StandardCharsets.US_ASCII))))));
    byte[] expected = riff(concat(features, webpChunk("ANIM", new byte[6]),
        webpChunk("ANMF", concat(frameHeader, pixels))));

    assertThat(remover.remove(original, ImageFormat.WEBP)).contains(expected);
  }

  private byte[] withMetadata(ImageFormat format, int orientation) throws IOException {
    byte[] exif = exif(orientation, SECRET);
    byte[] secret = SECRET.getBytes(StandardCharsets.US_ASCII);
    byte[] profile = COLOR_PROFILE.getBytes(StandardCharsets.US_ASCII);
    return switch (format) {
      case JPEG -> insert(plain(format), 2, concat(
          jpegSegment(0xE1, concat("Exif\0\0".getBytes(StandardCharsets.US_ASCII), exif)),
          jpegSegment(0xE1, concat("http://ns.adobe.com/xap/1.0/\0".getBytes(StandardCharsets.US_ASCII), secret)),
          jpegSegment(0xE2, concat("ICC_PROFILE\0\1\1".getBytes(StandardCharsets.US_ASCII), profile)),
          jpegSegment(0xE2, concat("MPF\0".getBytes(StandardCharsets.US_ASCII), secret)),
          jpegSegment(0xED, concat("Photoshop 3.0\0".getBytes(StandardCharsets.US_ASCII), secret)),
          jpegSegment(0xFE, secret)));
      // 머리 구획(IHDR) 바로 뒤에 넣는다
      case PNG -> insert(plain(format), 33, concat(
          pngChunk("iCCP", profile), pngChunk("eXIf", exif), pngChunk("iTXt", secret), pngChunk("tEXt", secret),
          pngChunk("zzZz", secret)));
      case WEBP -> riff(concat(
          // 색 프로필, EXIF, XMP가 있다는 표시와 37x21 크기
          webpChunk("VP8X", new byte[] {0x2C, 0, 0, 0, 36, 0, 0, 20, 0, 0}),
          webpChunk("ICCP", profile),
          Arrays.copyOfRange(LOSSLESS_WEBP, 12, LOSSLESS_WEBP.length),
          webpChunk("EXIF", exif), webpChunk("XMP ", secret), webpChunk("zzzz", secret)));
    };
  }

  private byte[] plain(ImageFormat format) throws IOException {
    if (format == ImageFormat.WEBP) {
      return LOSSLESS_WEBP;
    }
    BufferedImage image = new BufferedImage(37, 21, BufferedImage.TYPE_INT_RGB);
    for (int x = 0; x < 37; x++) {
      for (int y = 0; y < 21; y++) {
        image.setRGB(x, y, x * 6 << 16 | y * 12 << 8 | x * y % 256);
      }
    }
    ByteArrayOutputStream output = new ByteArrayOutputStream();
    ImageIO.write(image, format.getExtension(), output);
    return output.toByteArray();
  }

  private byte[] exif(int orientation, String trailing) {
    return concat(ByteBuffer.allocate(26)
        .put("MM".getBytes(StandardCharsets.US_ASCII)).putShort((short) 42).putInt(8)
        .putShort((short) 1)
        .putShort((short) 0x0112).putShort((short) 3).putInt(1).putShort((short) orientation).putShort((short) 0)
        .putInt(0).array(), trailing.getBytes(StandardCharsets.US_ASCII));
  }

  private byte[] jpegSegment(int marker, byte[] payload) {
    return ByteBuffer.allocate(payload.length + 4)
        .put((byte) 0xFF).put((byte) marker).putShort((short) (payload.length + 2)).put(payload).array();
  }

  private byte[] pngChunk(String type, byte[] data) {
    byte[] typeAndData = concat(type.getBytes(StandardCharsets.US_ASCII), data);
    CRC32 checksum = new CRC32();
    checksum.update(typeAndData);
    return ByteBuffer.allocate(data.length + 12)
        .putInt(data.length).put(typeAndData).putInt((int) checksum.getValue()).array();
  }

  private byte[] webpChunk(String type, byte[] data) {
    return ByteBuffer.allocate(8 + data.length + data.length % 2).order(ByteOrder.LITTLE_ENDIAN)
        .put(type.getBytes(StandardCharsets.US_ASCII)).putInt(data.length).put(data).array();
  }

  private byte[] riff(byte[] chunks) {
    return ByteBuffer.allocate(12 + chunks.length).order(ByteOrder.LITTLE_ENDIAN)
        .put("RIFF".getBytes(StandardCharsets.US_ASCII)).putInt(4 + chunks.length)
        .put("WEBP".getBytes(StandardCharsets.US_ASCII)).put(chunks).array();
  }

  private byte[] insert(byte[] target, int index, byte[] inserted) {
    return concat(Arrays.copyOf(target, index), inserted, Arrays.copyOfRange(target, index, target.length));
  }

  private byte[] concat(byte[]... parts) {
    ByteArrayOutputStream output = new ByteArrayOutputStream();
    for (byte[] part : parts) {
      output.writeBytes(part);
    }
    return output.toByteArray();
  }

  private String text(byte[] bytes) {
    return new String(bytes, StandardCharsets.ISO_8859_1);
  }

  private int[] pixels(byte[] content) throws IOException {
    BufferedImage image = ImageIO.read(new ByteArrayInputStream(content));
    return image.getRGB(0, 0, image.getWidth(), image.getHeight(), null, 0, image.getWidth());
  }
}
