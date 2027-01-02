package com.chuseok22.www.storedfile.application.service;

import java.nio.ByteBuffer;
import java.nio.ByteOrder;
import java.util.Arrays;
import java.util.Optional;
import lombok.AccessLevel;
import lombok.NoArgsConstructor;

/** EXIF에서 방향만 남긴다. 위치, 기기, 미리보기 사진 등 나머지는 옮기지 않는다. */
@NoArgsConstructor(access = AccessLevel.PRIVATE)
final class ExifOrientation {

  private static final int TIFF_MAGIC = 42;
  private static final int ENTRY_LENGTH = 12;
  private static final int ORIENTATION_TAG = 0x0112;
  private static final int SHORT_TYPE = 3;
  private static final int UPRIGHT = 1;
  private static final int MAX_ORIENTATION = 8;

  /** 방향만 든 새 EXIF(TIFF 구조)를 만든다. 방향이 없거나 이미 바르거나 읽을 수 없으면 비어 있다. */
  static Optional<byte[]> keepOnly(byte[] tiff) {
    try {
      return readOrientation(ByteBuffer.wrap(tiff))
          .filter(orientation -> orientation > UPRIGHT && orientation <= MAX_ORIENTATION)
          .map(ExifOrientation::write);
    } catch (IndexOutOfBoundsException e) {
      // 깨진 EXIF는 이미지를 보이는 데 필요하지 않으므로 버린다
      return Optional.empty();
    }
  }

  private static Optional<Integer> readOrientation(ByteBuffer tiff) {
    byte[] byteOrder = {tiff.get(0), tiff.get(1)};
    if (Arrays.equals(byteOrder, new byte[] {'I', 'I'})) {
      tiff.order(ByteOrder.LITTLE_ENDIAN);
    } else if (!Arrays.equals(byteOrder, new byte[] {'M', 'M'})) {
      return Optional.empty();
    }
    if (tiff.getShort(2) != TIFF_MAGIC) {
      return Optional.empty();
    }
    int directory = tiff.getInt(4);
    int entryCount = Short.toUnsignedInt(tiff.getShort(directory));
    for (int index = 0; index < entryCount; index++) {
      int entry = directory + 2 + index * ENTRY_LENGTH;
      if (tiff.getShort(entry) == ORIENTATION_TAG && tiff.getShort(entry + 2) == SHORT_TYPE) {
        return Optional.of(Short.toUnsignedInt(tiff.getShort(entry + 8)));
      }
    }
    return Optional.empty();
  }

  private static byte[] write(int orientation) {
    return ByteBuffer.allocate(26)
        .put((byte) 'M').put((byte) 'M').putShort((short) TIFF_MAGIC)
        .putInt(8)
        .putShort((short) 1)
        .putShort((short) ORIENTATION_TAG).putShort((short) SHORT_TYPE).putInt(1)
        .putShort((short) orientation).putShort((short) 0)
        .putInt(0)
        .array();
  }
}
