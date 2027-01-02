package com.chuseok22.www.project.application.controller;

import com.chuseok22.www.project.application.dto.response.ProjectResponse;
import com.chuseok22.www.project.application.service.ProjectService;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/projects")
@RequiredArgsConstructor
public class ProjectController {

  private final ProjectService projectService;

  @GetMapping
  public List<ProjectResponse> getProjects() {
    return projectService.getProjects();
  }

  @GetMapping("/{slug}")
  public ProjectResponse getProject(@PathVariable String slug) {
    return projectService.getProject(slug);
  }
}
