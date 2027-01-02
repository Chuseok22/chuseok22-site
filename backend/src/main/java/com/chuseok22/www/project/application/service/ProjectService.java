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

  @Transactional(readOnly = true)
  public ProjectResponse getProject(String slug) {
    return projectRepository.findBySlug(slug)
        .map(this::toResponse)
        .orElseThrow(() -> new CustomException(ErrorCode.PROJECT_NOT_FOUND));
  }

  @Transactional
  public ProjectResponse createProject(ProjectSaveRequest request) {
    checkSlug(request.slug(), null);
    Project project = Project.builder()
        .sortOrder(SortOrders.next(projectRepository.findAll()))
        .slug(request.slug())
        .kicker(request.kicker())
        .title(request.title())
        .englishName(request.englishName())
        .summary(request.summary())
        .role(request.role())
        .achievement(request.achievement())
        .workTitle(request.workTitle())
        .workItems(request.workItems())
        .paragraphs(request.paragraphs())
        .facts(request.facts())
        .links(request.links())
        .techGroups(request.techGroups())
        .panel(request.panel())
        .content(request.content())
        .contentImages(storedFileService.getContentImages(request.content()))
        .slides(toSlides(request.slides()))
        .build();
    return toResponse(projectRepository.save(project));
  }

  @Transactional
  public ProjectResponse updateProject(UUID id, ProjectSaveRequest request) {
    Project project = findProject(id);
    checkSlug(request.slug(), project);
    project.update(
        request.slug(), request.kicker(), request.title(), request.englishName(), request.summary(), request.role(),
        request.achievement(), request.workTitle(), request.workItems(), request.paragraphs(), request.facts(),
        request.links(), request.techGroups(), request.panel(), request.content(),
        storedFileService.getContentImages(request.content()), toSlides(request.slides()));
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

  // current는 지금 고치는 프로젝트다. 새로 만들 때는 null이다
  private void checkSlug(String slug, Project current) {
    if (projectRepository.findBySlug(slug).filter(found -> found != current).isPresent()) {
      throw new CustomException(ErrorCode.PROJECT_SLUG_DUPLICATED);
    }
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
        project.getSlug(),
        project.getKicker(),
        project.getTitle(),
        project.getEnglishName(),
        project.getSummary(),
        project.getRole(),
        project.getAchievement(),
        project.getWorkTitle(),
        project.getWorkItems(),
        project.getParagraphs(),
        project.getFacts(),
        project.getLinks(),
        project.getTechGroups(),
        project.getSlides().stream().map(this::toSlideResponse).toList(),
        project.getPanel(),
        project.getContent(),
        project.getContentImages().stream().map(storedFileUrlResolver::toImageResponse).toList());
  }

  private ProjectSlideResponse toSlideResponse(ProjectSlide slide) {
    StoredFile file = slide.getStoredFile();
    return new ProjectSlideResponse(
        slide.getCaption(),
        slide.getAlt(),
        file == null ? null : storedFileUrlResolver.publicUrl(file).orElse(null),
        file == null ? null : file.getWidth(),
        file == null ? null : file.getHeight(),
        file == null ? null : file.getId());
  }
}
