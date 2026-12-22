package com.chuseok22.www.profile.application.controller;

import com.chuseok22.www.profile.application.dto.response.ProfileResponse;
import com.chuseok22.www.profile.application.service.ProfileService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/profile")
@RequiredArgsConstructor
public class ProfileController {

  private final ProfileService profileService;

  @GetMapping
  public ProfileResponse getProfile() {
    return profileService.getProfile();
  }
}
