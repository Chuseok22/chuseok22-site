package com.chuseok22.www.profile.application.controller;

import com.chuseok22.www.profile.application.dto.request.ProfileUpdateRequest;
import com.chuseok22.www.profile.application.dto.response.ProfileResponse;
import com.chuseok22.www.profile.application.service.ProfileService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin/profile")
@RequiredArgsConstructor
public class ProfileAdminController {

  private final ProfileService profileService;

  @PutMapping
  public ProfileResponse saveProfile(@Valid @RequestBody ProfileUpdateRequest request) {
    return profileService.saveProfile(request);
  }
}
