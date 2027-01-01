package com.chuseok22.www.storedfile.application.service;

import com.chuseok22.www.storedfile.core.type.ImageFormat;
import com.chuseok22.www.storedfile.core.type.ImageHeader;
import java.nio.BufferUnderflowException;
import java.nio.ByteBuffer;
import java.nio.ByteOrder;
import java.nio.charset.StandardCharsets;
import java.util.Optional;
import org.springframework.stereotype.Component;

/** 파일 이름과 Content-Type은 보낸 쪽이 정하므로 믿지 않고, 내용의 시그니처로 형식과 크기를 읽는다. */
@Component
public class ImageHeaderReader {

  private static final long PNG_SIGNATURE = 0x89504E470D0A1A0AL;
  private static final int JPEG_START_OF_IMAGE = 0xFFD8;
  private static final int VP8_START_CODE = 0x9D012A;
  private static final int VP8L_SIGNATURE = 0x2F;

  public Optional<ImageHeader> read(byte[] content) {
    try {
      return readHeader(ByteBuffer.wrap(content)).filter(header -> header.width() > 0 && header.height() > 0);
    } catch (BufferUnderflowException | IndexOutOfBoundsException | IllegalArgumentException e) {
      // 머리말이 중간에 끊긴 파일은 이미지로 보지 않는다
      return Optional.empty();
    }
  }

  private Optional<ImageHeader> readHeader(ByteBuffer buffer) {
    if (buffer.getLong(0) == PNG_SIGNATURE) {
      return readPng(buffer);
    }
    if (unsignedShort(buffer, 0) == JPEG_START_OF_IMAGE) {
      return readJpeg(buffer);
    }
    if (tag(buffer, 0).equals("RIFF") && tag(buffer, 8).equals("WEBP")) {
      return readWebp(buffer);
    }
    return Optional.empty();
  }

  private Optional<ImageHeader> readPng(ByteBuffer buffer) {
    if (!tag(buffer, 12).equals("IHDR")) {
      return Optional.empty();
    }
    return Optional.of(new ImageHeader(ImageFormat.PNG, buffer.getInt(16), buffer.getInt(20)));
  }

  // 크기는 SOF 세그먼트에 있다. 그 앞의 세그먼트(EXIF 등)는 길이만큼 건너뛴다
  private Optional<ImageHeader> readJpeg(ByteBuffer buffer) {
    buffer.position(2);
    while (Byte.toUnsignedInt(buffer.get()) == 0xFF) {
      int marker = Byte.toUnsignedInt(buffer.get());
      while (marker == 0xFF) {
        marker = Byte.toUnsignedInt(buffer.get());
      }
      int segmentStart = buffer.position();
      if (isStartOfFrame(marker)) {
        int height = unsignedShort(buffer, segmentStart + 3);
        int width = unsignedShort(buffer, segmentStart + 5);
        return Optional.of(new ImageHeader(ImageFormat.JPEG, width, height));
      }
      int segmentLength = unsignedShort(buffer, segmentStart);
      if (segmentLength < 2) {
        return Optional.empty();
      }
      buffer.position(segmentStart + segmentLength);
    }
    return Optional.empty();
  }

  // 0xC0~0xCF 중 C4(허프만 표), C8(예약), CC(산술 부호화)는 SOF가 아니다
  private boolean isStartOfFrame(int marker) {
    return marker >= 0xC0 && marker <= 0xCF && marker != 0xC4 && marker != 0xC8 && marker != 0xCC;
  }

  private Optional<ImageHeader> readWebp(ByteBuffer buffer) {
    String chunk = tag(buffer, 12);
    buffer.order(ByteOrder.LITTLE_ENDIAN);
    return switch (chunk) {
      case "VP8 " -> readLossyWebp(buffer);
      case "VP8L" -> readLosslessWebp(buffer);
      case "VP8X" -> Optional.of(new ImageHeader(ImageFormat.WEBP,
          (buffer.getInt(24) & 0xFFFFFF) + 1, (buffer.getInt(26) >>> 8) + 1));
      default -> Optional.empty();
    };
  }

  private Optional<ImageHeader> readLossyWebp(ByteBuffer buffer) {
    int startCode = Byte.toUnsignedInt(buffer.get(23)) << 16
        | Byte.toUnsignedInt(buffer.get(24)) << 8
        | Byte.toUnsignedInt(buffer.get(25));
    if (startCode != VP8_START_CODE) {
      return Optional.empty();
    }
    return Optional.of(new ImageHeader(ImageFormat.WEBP,
        unsignedShort(buffer, 26) & 0x3FFF, unsignedShort(buffer, 28) & 0x3FFF));
  }

  private Optional<ImageHeader> readLosslessWebp(ByteBuffer buffer) {
    if (buffer.get(20) != VP8L_SIGNATURE) {
      return Optional.empty();
    }
    int sizeBits = buffer.getInt(21);
    return Optional.of(new ImageHeader(ImageFormat.WEBP,
        (sizeBits & 0x3FFF) + 1, (sizeBits >>> 14 & 0x3FFF) + 1));
  }

  private int unsignedShort(ByteBuffer buffer, int index) {
    return Short.toUnsignedInt(buffer.getShort(index));
  }

  private String tag(ByteBuffer buffer, int index) {
    byte[] bytes = new byte[4];
    buffer.get(index, bytes);
    return new String(bytes, StandardCharsets.US_ASCII);
  }
}
