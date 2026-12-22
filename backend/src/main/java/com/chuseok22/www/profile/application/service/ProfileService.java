package com.chuseok22.www.profile.application.service;

import com.chuseok22.www.common.application.exception.CustomException;
import com.chuseok22.www.common.application.exception.ErrorCode;
import com.chuseok22.www.profile.application.dto.request.ProfileUpdateRequest;
import com.chuseok22.www.profile.application.dto.response.ProfileResponse;
import com.chuseok22.www.profile.infrastructure.entity.Profile;
import com.chuseok22.www.profile.infrastructure.repository.ProfileRepository;
import com.chuseok22.www.storedfile.application.service.StoredFileUrlResolver;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class ProfileService {

  private final ProfileRepository profileRepository;
  private final StoredFileUrlResolver storedFileUrlResolver;

  // open-in-view가 꺼져 있어 지연 로딩되는 avatarFile을 트랜잭션 안에서 읽어야 한다
  @Transactional(readOnly = true)
  public ProfileResponse getProfile() {
    Profile profile = profileRepository.findFirstBy()
        .orElseThrow(() -> new CustomException(ErrorCode.PROFILE_NOT_FOUND));

    return toResponse(profile);
  }

  @Transactional
  public ProfileResponse saveProfile(ProfileUpdateRequest request) {
    String introLineFirst = request.introLines().get(0);
    String introLineSecond = request.introLines().get(1);
    String email = blankToNull(request.email());
    String githubUrl = blankToNull(request.githubUrl());
    String linkedinUrl = blankToNull(request.linkedinUrl());

    Profile profile = profileRepository.findFirstBy().orElse(null);
    if (profile == null) {
      profile = Profile.builder()
          .name(request.name())
          .englishName(request.englishName())
          .role(request.role())
          .introLineFirst(introLineFirst)
          .introLineSecond(introLineSecond)
          .email(email)
          .githubUrl(githubUrl)
          .linkedinUrl(linkedinUrl)
          .build();
    } else {
      profile.update(request.name(), request.englishName(), request.role(), introLineFirst, introLineSecond,
          email, githubUrl, linkedinUrl);
    }

    return toResponse(profileRepository.save(profile));
  }

  private ProfileResponse toResponse(Profile profile) {
    String avatarUrl = profile.getAvatarFile() == null
        ? null
        : storedFileUrlResolver.publicUrl(profile.getAvatarFile()).orElse(null);

    return new ProfileResponse(
        profile.getName(),
        profile.getEnglishName(),
        profile.getRole(),
        List.of(profile.getIntroLineFirst(), profile.getIntroLineSecond()),
        avatarUrl,
        profile.getEmail(),
        profile.getGithubUrl(),
        profile.getLinkedinUrl());
  }

  private String blankToNull(String value) {
    return value == null || value.isBlank() ? null : value;
  }
}
