package com.chuseok22.www.profile.application.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.when;

import com.chuseok22.www.common.application.exception.CustomException;
import com.chuseok22.www.common.application.exception.ErrorCode;
import com.chuseok22.www.profile.application.dto.response.ProfileResponse;
import com.chuseok22.www.profile.infrastructure.entity.Profile;
import com.chuseok22.www.profile.infrastructure.repository.ProfileRepository;
import com.chuseok22.www.storedfile.application.service.StoredFileService;
import com.chuseok22.www.storedfile.application.service.StoredFileUrlResolver;
import com.chuseok22.www.storedfile.core.constant.StoredFileKind;
import com.chuseok22.www.storedfile.core.constant.StoredFileVisibility;
import com.chuseok22.www.storedfile.infrastructure.entity.StoredFile;
import com.chuseok22.www.storedfile.infrastructure.properties.MediaProperties;
import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class ProfileServiceTest {

  private static final String BASE_URL = "https://api.example.com/media";

  @Mock
  private ProfileRepository profileRepository;

  @Mock
  private StoredFileService storedFileService;

  private ProfileService profileService;

  @BeforeEach
  void setUp() {
    profileService = new ProfileService(profileRepository, storedFileService,
        new StoredFileUrlResolver(new MediaProperties(BASE_URL, "/media")));
  }

  @Test
  void noProfile_throwsProfileNotFound() {
    when(profileRepository.findFirstBy()).thenReturn(Optional.empty());

    assertThatThrownBy(() -> profileService.getProfile())
        .isInstanceOfSatisfying(CustomException.class,
            exception -> assertThat(exception.getErrorCode()).isEqualTo(ErrorCode.PROFILE_NOT_FOUND));
  }

  @Test
  void withoutAvatar_hasNullAvatarUrl_andIntroLinesInOrder() {
    when(profileRepository.findFirstBy()).thenReturn(Optional.of(profile(null)));

    ProfileResponse response = profileService.getProfile();

    assertThat(response.avatarUrl()).isNull();
    assertThat(response.introLines()).containsExactly("첫째 줄", "둘째 줄");
  }

  @Test
  void withPublicAvatar_buildsUrl() {
    StoredFile avatar = avatarFile(StoredFileVisibility.PUBLIC, "public/ab/cd.webp");
    when(profileRepository.findFirstBy()).thenReturn(Optional.of(profile(avatar)));

    ProfileResponse response = profileService.getProfile();

    assertThat(response.avatarUrl()).isEqualTo(BASE_URL + "/public/ab/cd.webp");
  }

  @Test
  void withPrivateAvatar_hasNullAvatarUrl() {
    StoredFile avatar = avatarFile(StoredFileVisibility.PRIVATE, "private/ab/cd.webp");
    when(profileRepository.findFirstBy()).thenReturn(Optional.of(profile(avatar)));

    ProfileResponse response = profileService.getProfile();

    assertThat(response.avatarUrl()).isNull();
  }

  @Test
  void optionalLinks_passThroughWhenPresent() {
    when(profileRepository.findFirstBy()).thenReturn(Optional.of(profile(null)));

    ProfileResponse response = profileService.getProfile();

    assertThat(response.email()).isEqualTo("owner@example.com");
    assertThat(response.githubUrl()).isEqualTo("https://github.com/example");
    assertThat(response.linkedinUrl()).isEqualTo("https://linkedin.com/in/example");
    assertThat(response.introLines()).isEqualTo(List.of("첫째 줄", "둘째 줄"));
  }

  private Profile profile(StoredFile avatarFile) {
    return Profile.builder()
        .name("홍길동")
        .englishName("Gildong Hong")
        .role("Backend Developer")
        .introLineFirst("첫째 줄")
        .introLineSecond("둘째 줄")
        .email("owner@example.com")
        .githubUrl("https://github.com/example")
        .linkedinUrl("https://linkedin.com/in/example")
        .avatarFile(avatarFile)
        .build();
  }

  private StoredFile avatarFile(StoredFileVisibility visibility, String storageKey) {
    return StoredFile.builder()
        .storageKey(storageKey)
        .kind(StoredFileKind.IMAGE)
        .visibility(visibility)
        .contentType("image/webp")
        .sizeBytes(1024L)
        .sha256("0".repeat(64))
        .width(100)
        .height(100)
        .build();
  }
}
