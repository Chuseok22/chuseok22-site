package com.chuseok22.www.profile.application.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.chuseok22.www.profile.application.dto.request.ProfileUpdateRequest;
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
import java.util.UUID;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class ProfileServiceSaveTest {

  @Mock
  private ProfileRepository profileRepository;

  @Mock
  private StoredFileService storedFileService;

  private ProfileService profileService;

  @BeforeEach
  void setUp() {
    profileService = new ProfileService(profileRepository, storedFileService,
        new StoredFileUrlResolver(new MediaProperties("https://api.example.com/media", "/media")));
  }

  @Test
  void noRow_createsProfile() {
    when(profileRepository.findFirstBy()).thenReturn(Optional.empty());
    when(profileRepository.save(any(Profile.class))).thenAnswer(invocation -> invocation.getArgument(0));

    ProfileResponse response = profileService.saveProfile(request("owner@example.com", "https://github.com/example", null));

    ArgumentCaptor<Profile> saved = ArgumentCaptor.forClass(Profile.class);
    verify(profileRepository).save(saved.capture());
    assertThat(saved.getValue().getName()).isEqualTo("홍길동");
    assertThat(saved.getValue().getEnglishName()).isEqualTo("Gildong Hong");
    assertThat(saved.getValue().getRole()).isEqualTo("Backend Developer");
    assertThat(saved.getValue().getIntroLineFirst()).isEqualTo("첫째 줄");
    assertThat(saved.getValue().getIntroLineSecond()).isEqualTo("둘째 줄");
    assertThat(saved.getValue().getAvatarFile()).isNull();
    assertThat(response.name()).isEqualTo("홍길동");
    assertThat(response.introLines()).containsExactly("첫째 줄", "둘째 줄");
    assertThat(response.avatarUrl()).isNull();
    assertThat(response.githubUrl()).isEqualTo("https://github.com/example");
    assertThat(response.linkedinUrl()).isNull();
  }

  @Test
  void existingRow_replacesFieldsAndAvatar_onSameEntity() {
    StoredFile avatar = StoredFile.builder()
        .storageKey("public/ab/cd.webp")
        .kind(StoredFileKind.IMAGE)
        .visibility(StoredFileVisibility.PUBLIC)
        .contentType("image/webp")
        .sizeBytes(1024L)
        .sha256("0".repeat(64))
        .width(100)
        .height(100)
        .build();
    Profile existing = Profile.builder()
        .name("이전")
        .englishName("Old")
        .role("Old Role")
        .introLineFirst("옛 첫째")
        .introLineSecond("옛 둘째")
        .email("old@example.com")
        .build();
    UUID avatarFileId = UUID.randomUUID();
    when(storedFileService.getPublicImage(avatarFileId)).thenReturn(avatar);
    when(profileRepository.findFirstBy()).thenReturn(Optional.of(existing));
    when(profileRepository.save(any(Profile.class))).thenAnswer(invocation -> invocation.getArgument(0));

    ProfileResponse response = profileService.saveProfile(new ProfileUpdateRequest(
        "홍길동", "Gildong Hong", "Backend Developer", List.of("첫째 줄", "둘째 줄"), "new@example.com", null, null, avatarFileId));

    ArgumentCaptor<Profile> saved = ArgumentCaptor.forClass(Profile.class);
    verify(profileRepository).save(saved.capture());
    assertThat(saved.getValue()).isSameAs(existing);
    assertThat(existing.getName()).isEqualTo("홍길동");
    assertThat(existing.getEmail()).isEqualTo("new@example.com");
    assertThat(existing.getAvatarFile()).isSameAs(avatar);
    assertThat(response.avatarUrl()).isEqualTo("https://api.example.com/media/public/ab/cd.webp");
  }

  @Test
  void withoutAvatarFileId_removesAvatar() {
    Profile existing = Profile.builder()
        .name("홍길동")
        .introLineFirst("첫째 줄")
        .introLineSecond("둘째 줄")
        .avatarFile(StoredFile.builder().build())
        .build();
    when(profileRepository.findFirstBy()).thenReturn(Optional.of(existing));
    when(profileRepository.save(any(Profile.class))).thenAnswer(invocation -> invocation.getArgument(0));

    ProfileResponse response = profileService.saveProfile(request(null, null, null));

    assertThat(existing.getAvatarFile()).isNull();
    assertThat(response.avatarUrl()).isNull();
    assertThat(response.avatarFileId()).isNull();
  }

  @Test
  void blankOptionalFields_becomeNull() {
    when(profileRepository.findFirstBy()).thenReturn(Optional.empty());
    when(profileRepository.save(any(Profile.class))).thenAnswer(invocation -> invocation.getArgument(0));

    ProfileResponse response = profileService.saveProfile(request("", "   ", ""));

    ArgumentCaptor<Profile> saved = ArgumentCaptor.forClass(Profile.class);
    verify(profileRepository).save(saved.capture());
    assertThat(saved.getValue().getEmail()).isNull();
    assertThat(saved.getValue().getGithubUrl()).isNull();
    assertThat(saved.getValue().getLinkedinUrl()).isNull();
    assertThat(response.email()).isNull();
    assertThat(response.githubUrl()).isNull();
    assertThat(response.linkedinUrl()).isNull();
  }

  private ProfileUpdateRequest request(String email, String githubUrl, String linkedinUrl) {
    return new ProfileUpdateRequest("홍길동", "Gildong Hong", "Backend Developer",
        List.of("첫째 줄", "둘째 줄"), email, githubUrl, linkedinUrl, null);
  }
}
