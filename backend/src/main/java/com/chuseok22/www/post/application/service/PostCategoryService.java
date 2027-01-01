package com.chuseok22.www.post.application.service;

import com.chuseok22.www.common.application.exception.CustomException;
import com.chuseok22.www.common.application.exception.ErrorCode;
import com.chuseok22.www.common.application.service.SortOrders;
import com.chuseok22.www.post.application.dto.request.PostCategorySaveRequest;
import com.chuseok22.www.post.application.dto.response.PostCategoryResponse;
import com.chuseok22.www.post.application.dto.response.PostCategorySummary;
import com.chuseok22.www.post.infrastructure.entity.PostCategory;
import com.chuseok22.www.post.infrastructure.repository.CategoryPostCount;
import com.chuseok22.www.post.infrastructure.repository.PostCategoryRepository;
import com.chuseok22.www.post.infrastructure.repository.PostRepository;
import java.time.Clock;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;
import java.util.stream.Stream;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class PostCategoryService {

  private final PostCategoryRepository postCategoryRepository;
  private final PostRepository postRepository;
  private final Clock clock;

  // 초안만 있는 분류는 이름만으로도 쓰고 있는 글이 드러나므로 뺀다
  @Transactional(readOnly = true)
  public List<PostCategoryResponse> getPublicCategories() {
    return toResponses(postRepository.countPublishedByCategory(clock.instant())).stream()
        .filter(category -> category.postCount() > 0)
        .toList();
  }

  @Transactional(readOnly = true)
  public List<PostCategoryResponse> getAllCategories() {
    return toResponses(postRepository.countByCategory());
  }

  @Transactional
  public PostCategorySummary createCategory(PostCategorySaveRequest request) {
    validateUnique(null, request);
    PostCategory category = PostCategory.builder()
        .sortOrder(SortOrders.next(postCategoryRepository.findAll()))
        .name(request.name())
        .slug(request.slug())
        .build();
    return PostCategorySummary.from(postCategoryRepository.save(category));
  }

  @Transactional
  public PostCategorySummary updateCategory(UUID id, PostCategorySaveRequest request) {
    PostCategory category = findCategory(id);
    validateUnique(id, request);
    category.update(request.name(), request.slug());
    return PostCategorySummary.from(category);
  }

  @Transactional
  public void deleteCategory(UUID id) {
    PostCategory category = findCategory(id);
    if (postRepository.existsByCategoryId(id)) {
      throw new CustomException(ErrorCode.POST_CATEGORY_IN_USE);
    }
    postCategoryRepository.delete(category);
  }

  @Transactional
  public void updateOrder(List<UUID> ids) {
    SortOrders.apply(postCategoryRepository.findAll(), ids);
  }

  private List<PostCategoryResponse> toResponses(List<CategoryPostCount> counts) {
    Map<UUID, Long> countsByCategoryId = counts.stream()
        .collect(Collectors.toMap(CategoryPostCount::categoryId, CategoryPostCount::postCount));
    return postCategoryRepository.findAllByOrderBySortOrder().stream()
        .map(category -> PostCategoryResponse.of(category, countsByCategoryId.getOrDefault(category.getId(), 0L)))
        .toList();
  }

  private void validateUnique(UUID id, PostCategorySaveRequest request) {
    boolean duplicated = Stream.of(
            postCategoryRepository.findByNameIgnoreCase(request.name()),
            postCategoryRepository.findBySlug(request.slug()))
        .flatMap(Optional::stream)
        .anyMatch(found -> !found.getId().equals(id));
    if (duplicated) {
      throw new CustomException(ErrorCode.POST_CATEGORY_DUPLICATED);
    }
  }

  private PostCategory findCategory(UUID id) {
    return postCategoryRepository.findById(id)
        .orElseThrow(() -> new CustomException(ErrorCode.POST_CATEGORY_NOT_FOUND));
  }
}
