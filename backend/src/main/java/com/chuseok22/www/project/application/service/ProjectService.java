package com.chuseok22.www.project.application.service;

import com.chuseok22.www.common.application.exception.CustomException;
import com.chuseok22.www.common.application.exception.ErrorCode;
import com.chuseok22.www.common.application.service.SortOrders;
import com.chuseok22.www.project.application.dto.request.ProjectSaveRequest;
import com.chuseok22.www.project.application.dto.request.ProjectSlideRequest;
import com.chuseok22.www.project.application.dto.response.ProjectResponse;
import com.chuseok22.www.project.application.dto.response.ProjectSlideResponse;
import com.chuseok22.www.project.infrastructure.entity.Project;
import com.chuseok22.www.project.infrastructure.entity.ProjectSlide;
import com.chuseok22.www.project.infrastructure.repository.ProjectRepository;
import com.chuseok22.www.storedfile.application.service.StoredFileService;
import com.chuseok22.www.storedfile.application.service.StoredFileUrlResolver;
import com.chuseok22.www.storedfile.infrastructure.entity.StoredFile;
import java.util.List;
import java.util.UUID;
import java.util.stream.IntStream;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class ProjectService {

  private final ProjectRepository projectRepository;
  private final StoredFileService storedFileService;
  private final StoredFileUrlResolver storedFileUrlResolver;

  @Transactional(readOnly = true)
  public List<ProjectResponse> getProjects() {
    return projectRepository.findAllByOrderBySortOrder().stream().map(this::toResponse).toList();
  }

  @Transactional
  public ProjectResponse createProject(ProjectSaveRequest request) {
    Project project = Project.builder()
        .sortOrder(SortOrders.next(projectRepository.findAll()))
        .kicker(request.kicker())
        .title(request.title())
        .paragraphs(request.paragraphs())
        .facts(request.facts())
        .links(request.links())
        .techGroups(request.techGroups())
        .panel(request.panel())
        .detailGroups(request.detailGroups())
        .slides(toSlides(request.slides()))
        .build();
    return toResponse(projectRepository.save(project));
  }

  @Transactional
  public ProjectResponse updateProject(UUID id, ProjectSaveRequest request) {
    Project project = findProject(id);
    project.update(
        request.kicker(), request.title(), request.paragraphs(), request.facts(), request.links(),
        request.techGroups(), request.panel(), request.detailGroups(), toSlides(request.slides()));
    return toResponse(project);
  }

  @Transactional
  public void deleteProject(UUID id) {
    projectRepository.delete(findProject(id));
  }

  @Transactional
  public void updateOrder(List<UUID> ids) {
    SortOrders.apply(projectRepository.findAll(), ids);
  }

  private Project findProject(UUID id) {
    return projectRepository.findById(id)
        .orElseThrow(() -> new CustomException(ErrorCode.PROJECT_NOT_FOUND));
  }

  private List<ProjectSlide> toSlides(List<ProjectSlideRequest> requests) {
    return IntStream.range(0, requests.size()).mapToObj(index -> toSlide(index, requests.get(index))).toList();
  }

  private ProjectSlide toSlide(int sortOrder, ProjectSlideRequest request) {
    return ProjectSlide.builder()
        .sortOrder(sortOrder)
        .caption(request.caption())
        .alt(request.alt())
        .storedFile(request.storedFileId() == null ? null : storedFileService.getPublicImage(request.storedFileId()))
        .build();
  }

  private ProjectResponse toResponse(Project project) {
    return new ProjectResponse(
        project.getId(),
        project.getKicker(),
        project.getTitle(),
        project.getParagraphs(),
        project.getFacts(),
        project.getLinks(),
        project.getTechGroups(),
        project.getSlides().stream().map(this::toSlideResponse).toList(),
        project.getPanel(),
        project.getDetailGroups());
  }

  private ProjectSlideResponse toSlideResponse(ProjectSlide slide) {
    StoredFile file = slide.getStoredFile();
    return new ProjectSlideResponse(
        slide.getCaption(),
        slide.getAlt(),
        file == null ? null : storedFileUrlResolver.publicUrl(file).orElse(null),
        file == null ? null : file.getId());
  }
}
