package com.chuseok22.www.storedfile.application.service;

import com.chuseok22.www.storedfile.core.type.ImageFormat;
import java.io.ByteArrayOutputStream;
import java.nio.BufferUnderflowException;
import java.nio.ByteBuffer;
import java.nio.ByteOrder;
import java.nio.charset.StandardCharsets;
import java.util.Arrays;
import java.util.Optional;
import java.util.Set;
import java.util.zip.CRC32;
import org.springframework.stereotype.Component;

/**
 * 촬영 위치가 들어갈 수 있는 정보(EXIF, XMP, IPTC, 설명 글 등)를 뺀다. 다시 압축하지 않아 화소와 색 프로필은 그대로다.
 * 지울 것을 고르지 않고 화면에 필요한 구획만 옮기므로, 모르는 구획과 이미지 끝 뒤에 붙은 자료도 빠진다.
 */
@Component
public class ImageMetadataRemover {

  private static final int PNG_SIGNATURE_LENGTH = 8;
  private static final int PNG_CHUNK_OVERHEAD = 12;
  // 마지막 줄은 움직이는 PNG의 구획이다
  private static final Set<String> PNG_KEPT_CHUNKS = Set.of(
      "IHDR", "PLTE", "IDAT", "IEND", "tRNS", "bKGD", "hIST", "sPLT", "pHYs",
      "cHRM", "gAMA", "iCCP", "sBIT", "sRGB", "cICP", "mDCV", "cLLI",
      "acTL", "fcTL", "fdAT");

  private static final int RIFF_HEADER_LENGTH = 12;
  private static final int WEBP_CHUNK_HEADER_LENGTH = 8;
  private static final int WEBP_FEATURES_LENGTH = 10;
  private static final int WEBP_EXIF_FLAG = 0x08;
  private static final int WEBP_XMP_FLAG = 0x04;
  private static final int WEBP_FRAME_HEADER_LENGTH = 16;
  private static final String WEBP_FRAME = "ANMF";
  private static final Set<String> WEBP_PIXEL_CHUNKS = Set.of("VP8 ", "VP8L");
  private static final Set<String> WEBP_KEPT_CHUNKS = Set.of("ICCP", "ALPH", "ANIM");

  private static final int JPEG_END_OF_IMAGE = 0xD9;
  private static final int JPEG_START_OF_SCAN = 0xDA;
  private static final byte[] JPEG_EXIF_ID = {'E', 'x', 'i', 'f', 0, 0};
  private static final byte[] JPEG_JFIF_ID = {'J', 'F', 'I', 'F', 0};
  private static final byte[] JPEG_COLOR_PROFILE_ID = "ICC_PROFILE\0".getBytes(StandardCharsets.US_ASCII);
  private static final byte[] JPEG_ADOBE_ID = {'A', 'd', 'o', 'b', 'e'};

  /** 구조가 깨졌거나 중간에 잘린 파일이면 비어 있다. */
  public Optional<byte[]> remove(byte[] content, ImageFormat format) {
    try {
      ByteBuffer source = ByteBuffer.wrap(content);
      return switch (format) {
        case JPEG -> removeFromJpeg(source);
        case PNG -> removeFromPng(source);
        case WEBP -> removeFromWebp(source);
      };
    } catch (BufferUnderflowException | IndexOutOfBoundsException | IllegalArgumentException e) {
      return Optional.empty();
    }
  }

  private Optional<byte[]> removeFromJpeg(ByteBuffer source) {
    ByteArrayOutputStream output = new ByteArrayOutputStream(source.capacity());
    output.writeBytes(read(source, 2));
    boolean hasScan = false;
    boolean hasExif = false;
    while (true) {
      int marker = readJpegMarker(source);
      if (marker == JPEG_END_OF_IMAGE) {
        writeJpegMarker(output, marker);
        return hasScan ? Optional.of(output.toByteArray()) : Optional.empty();
      }
      byte[] payload = read(source, Short.toUnsignedInt(source.getShort()) - 2);
      if (isJpegImageSegment(marker, payload)) {
        writeJpegSegment(output, marker, payload);
      } else if (marker == 0xE1 && !hasExif && startsWith(payload, JPEG_EXIF_ID)) {
        // EXIF가 여럿이면 첫 번째만 쓰인다
        hasExif = true;
        ExifOrientation.keepOnly(withoutExifId(payload))
            .ifPresent(exif -> writeJpegSegment(output, marker, concat(JPEG_EXIF_ID, exif)));
      }
      if (marker == JPEG_START_OF_SCAN) {
        hasScan = true;
        output.writeBytes(read(source, compressedLength(source)));
      }
    }
  }

  // 구획 사이에 군더더기 바이트가 있어도 브라우저는 보여 주므로, 다음 마커까지 건너뛴다
  private int readJpegMarker(ByteBuffer source) {
    int previous = 0;
    while (true) {
      int current = Byte.toUnsignedInt(source.get());
      if (previous == 0xFF && current != 0xFF && current != 0) {
        return current;
      }
      previous = current;
    }
  }

  // 0xC0~0xCF는 프레임과 허프만 표, 0xDA~0xDF는 스캔과 양자화 표 등이다. 앱 구획은 색을 정하는 것만 남긴다
  private boolean isJpegImageSegment(int marker, byte[] payload) {
    return switch (marker) {
      case 0xE0 -> startsWith(payload, JPEG_JFIF_ID);
      case 0xE2 -> startsWith(payload, JPEG_COLOR_PROFILE_ID);
      case 0xEE -> startsWith(payload, JPEG_ADOBE_ID);
      default -> marker >= 0xC0 && marker <= 0xCF || marker >= JPEG_START_OF_SCAN && marker <= 0xDF;
    };
  }

  // 압축된 화소는 다음 마커까지다. 0xFF00은 화소 값이고 0xFFD0~0xFFD7은 화소 사이의 구분이라 지나간다.
  // 마커 앞에는 0xFF가 더 붙을 수 있어 마지막 0xFF에서 판단한다
  private int compressedLength(ByteBuffer source) {
    int index = source.position();
    while (true) {
      if (source.get(index) == (byte) 0xFF) {
        int next = Byte.toUnsignedInt(source.get(index + 1));
        if (next != 0 && next != 0xFF && (next < 0xD0 || next > 0xD7)) {
          return index - source.position();
        }
      }
      index++;
    }
  }

  private void writeJpegSegment(ByteArrayOutputStream output, int marker, byte[] payload) {
    writeJpegMarker(output, marker);
    output.writeBytes(ByteBuffer.allocate(2).putShort((short) (payload.length + 2)).array());
    output.writeBytes(payload);
  }

  private void writeJpegMarker(ByteArrayOutputStream output, int marker) {
    output.write(0xFF);
    output.write(marker);
  }

  private Optional<byte[]> removeFromPng(ByteBuffer source) {
    ByteArrayOutputStream output = new ByteArrayOutputStream(source.capacity());
    output.writeBytes(read(source, PNG_SIGNATURE_LENGTH));
    boolean hasPixels = false;
    while (true) {
      int length = source.getInt(source.position());
      String type = tag(source, source.position() + 4);
      // 길이 칸이 아주 크면 더할 때 넘칠 수 있다. 음수가 되면 read가 거절한다
      byte[] chunk = read(source, length < 0 ? length : length + PNG_CHUNK_OVERHEAD);
      if (PNG_KEPT_CHUNKS.contains(type)) {
        output.writeBytes(chunk);
      } else if (type.equals("eXIf")) {
        ExifOrientation.keepOnly(Arrays.copyOfRange(chunk, 8, 8 + length))
            .ifPresent(exif -> output.writeBytes(pngExifChunk(exif)));
      }
      hasPixels |= type.equals("IDAT");
      if (type.equals("IEND")) {
        return hasPixels ? Optional.of(output.toByteArray()) : Optional.empty();
      }
    }
  }

  private byte[] pngExifChunk(byte[] exif) {
    byte[] typeAndData = concat("eXIf".getBytes(StandardCharsets.US_ASCII), exif);
    CRC32 checksum = new CRC32();
    checksum.update(typeAndData);
    return ByteBuffer.allocate(exif.length + PNG_CHUNK_OVERHEAD)
        .putInt(exif.length)
        .put(typeAndData)
        .putInt((int) checksum.getValue())
        .array();
  }

  private Optional<byte[]> removeFromWebp(ByteBuffer source) {
    source.order(ByteOrder.LITTLE_ENDIAN);
    int end = source.getInt(4) + WEBP_CHUNK_HEADER_LENGTH;
    // 적힌 크기보다 짧으면 잘린 파일이다. limit이 예외를 내고, 적힌 크기 뒤에 붙은 것은 읽지 않는다
    source.limit(end);
    ByteArrayOutputStream chunks = new ByteArrayOutputStream(end);
    byte[] features = null;
    Optional<byte[]> orientation = Optional.empty();
    boolean hasPixels = false;
    source.position(RIFF_HEADER_LENGTH);
    while (source.hasRemaining()) {
      String type = tag(source, source.position());
      byte[] payload = readWebpPayload(source);
      if (type.equals("VP8X") && features == null) {
        features = Arrays.copyOf(payload, WEBP_FEATURES_LENGTH);
      } else if (WEBP_PIXEL_CHUNKS.contains(type)) {
        writeWebpChunk(chunks, type, payload);
        hasPixels = true;
      } else if (type.equals(WEBP_FRAME)) {
        writeWebpChunk(chunks, type, removeFromWebpFrame(payload));
        hasPixels = true;
      } else if (WEBP_KEPT_CHUNKS.contains(type)) {
        writeWebpChunk(chunks, type, payload);
      } else if (type.equals("EXIF") && orientation.isEmpty()) {
        orientation = ExifOrientation.keepOnly(startsWith(payload, JPEG_EXIF_ID) ? withoutExifId(payload) : payload);
      }
    }
    return hasPixels ? Optional.of(assembleWebp(features, chunks, orientation)) : Optional.empty();
  }

  // 움직이는 WebP의 프레임은 머리말 뒤에 다시 구획을 담는다
  private byte[] removeFromWebpFrame(byte[] frame) {
    ByteBuffer source = ByteBuffer.wrap(frame).order(ByteOrder.LITTLE_ENDIAN);
    ByteArrayOutputStream output = new ByteArrayOutputStream(frame.length);
    output.writeBytes(read(source, WEBP_FRAME_HEADER_LENGTH));
    while (source.hasRemaining()) {
      String type = tag(source, source.position());
      byte[] payload = readWebpPayload(source);
      if (WEBP_PIXEL_CHUNKS.contains(type) || type.equals("ALPH")) {
        writeWebpChunk(output, type, payload);
      }
    }
    return output.toByteArray();
  }

  private byte[] readWebpPayload(ByteBuffer source) {
    int length = source.getInt(source.position() + 4);
    source.position(source.position() + WEBP_CHUNK_HEADER_LENGTH);
    byte[] payload = read(source, length);
    // 홀수 길이 뒤에는 빈칸 한 바이트가 온다
    if (length % 2 == 1 && source.hasRemaining()) {
      source.get();
    }
    return payload;
  }

  // EXIF는 머리말(VP8X)에 있다고 표시했을 때만 쓰인다. 표시가 없던 파일은 방향을 살리면 오히려 돌아가 보인다
  private byte[] assembleWebp(byte[] features, ByteArrayOutputStream chunks, Optional<byte[]> orientation) {
    ByteArrayOutputStream body = new ByteArrayOutputStream(chunks.size());
    boolean keepsOrientation = features != null && (features[0] & WEBP_EXIF_FLAG) != 0 && orientation.isPresent();
    if (features != null) {
      features[0] &= (byte) ~(WEBP_XMP_FLAG | (keepsOrientation ? 0 : WEBP_EXIF_FLAG));
      writeWebpChunk(body, "VP8X", features);
    }
    body.writeBytes(chunks.toByteArray());
    if (keepsOrientation) {
      writeWebpChunk(body, "EXIF", orientation.get());
    }
    return ByteBuffer.allocate(RIFF_HEADER_LENGTH + body.size()).order(ByteOrder.LITTLE_ENDIAN)
        .put("RIFF".getBytes(StandardCharsets.US_ASCII))
        .putInt(body.size() + 4)
        .put("WEBP".getBytes(StandardCharsets.US_ASCII))
        .put(body.toByteArray())
        .array();
  }

  private void writeWebpChunk(ByteArrayOutputStream output, String type, byte[] payload) {
    output.writeBytes(type.getBytes(StandardCharsets.US_ASCII));
    output.writeBytes(ByteBuffer.allocate(4).order(ByteOrder.LITTLE_ENDIAN).putInt(payload.length).array());
    output.writeBytes(payload);
    if (payload.length % 2 == 1) {
      output.write(0);
    }
  }

  // 파일에 적힌 길이는 믿을 수 없다. 메모리를 잡기 전에 남은 크기와 비교한다
  private byte[] read(ByteBuffer source, int length) {
    if (length < 0 || length > source.remaining()) {
      throw new IllegalArgumentException("남은 크기보다 긴 구획: " + length);
    }
    byte[] bytes = new byte[length];
    source.get(bytes);
    return bytes;
  }

  private String tag(ByteBuffer source, int index) {
    byte[] bytes = new byte[4];
    source.get(index, bytes);
    return new String(bytes, StandardCharsets.US_ASCII);
  }

  private boolean startsWith(byte[] content, byte[] prefix) {
    return content.length >= prefix.length && Arrays.equals(content, 0, prefix.length, prefix, 0, prefix.length);
  }

  private byte[] withoutExifId(byte[] payload) {
    return Arrays.copyOfRange(payload, JPEG_EXIF_ID.length, payload.length);
  }

  private byte[] concat(byte[] first, byte[] second) {
    return ByteBuffer.allocate(first.length + second.length).put(first).put(second).array();
  }
}
