package com.chuseok22.www.project.application.controller;

import com.chuseok22.www.project.application.dto.request.ProjectSaveRequest;
import com.chuseok22.www.project.application.dto.response.ProjectResponse;
import com.chuseok22.www.project.application.service.ProjectService;
import com.chuseok22.www.common.application.dto.request.OrderUpdateRequest;
import jakarta.validation.Valid;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin/projects")
@RequiredArgsConstructor
public class ProjectAdminController {

  private final ProjectService projectService;

  @PostMapping
  @ResponseStatus(HttpStatus.CREATED)
  public ProjectResponse createProject(@Valid @RequestBody ProjectSaveRequest request) {
    return projectService.createProject(request);
  }

  @PutMapping("/{id}")
  public ProjectResponse updateProject(@PathVariable UUID id, @Valid @RequestBody ProjectSaveRequest request) {
    return projectService.updateProject(id, request);
  }

  @DeleteMapping("/{id}")
  @ResponseStatus(HttpStatus.NO_CONTENT)
  public void deleteProject(@PathVariable UUID id) {
    projectService.deleteProject(id);
  }

  @PutMapping("/order")
  @ResponseStatus(HttpStatus.NO_CONTENT)
  public void updateOrder(@Valid @RequestBody OrderUpdateRequest request) {
    projectService.updateOrder(request.ids());
  }
}
