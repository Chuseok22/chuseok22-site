package com.chuseok22.www.post.application.service;

import com.chuseok22.www.common.application.dto.response.PageResponse;
import com.chuseok22.www.common.application.exception.CustomException;
import com.chuseok22.www.common.application.exception.ErrorCode;
import com.chuseok22.www.post.application.dto.request.PostSaveRequest;
import com.chuseok22.www.post.application.dto.request.PostSearchRequest;
import com.chuseok22.www.post.application.dto.response.PostCategorySummary;
import com.chuseok22.www.post.application.dto.response.PostImageResponse;
import com.chuseok22.www.post.application.dto.response.PostResponse;
import com.chuseok22.www.post.application.dto.response.PostSummaryResponse;
import com.chuseok22.www.post.core.constant.PostStatus;
import com.chuseok22.www.post.core.type.MediaReferences;
import com.chuseok22.www.post.infrastructure.entity.Post;
import com.chuseok22.www.post.infrastructure.entity.PostCategory;
import com.chuseok22.www.post.infrastructure.entity.PostTag;
import com.chuseok22.www.post.infrastructure.repository.PostCategoryRepository;
import com.chuseok22.www.post.infrastructure.repository.PostRepository;
import com.chuseok22.www.post.infrastructure.repository.PostSpecifications;
import com.chuseok22.www.post.infrastructure.repository.PostTagRepository;
import com.chuseok22.www.storedfile.application.service.StoredFileService;
import com.chuseok22.www.storedfile.application.service.StoredFileUrlResolver;
import com.chuseok22.www.storedfile.infrastructure.entity.StoredFile;
import java.time.Clock;
import java.time.Instant;
import java.util.ArrayList;
import java.util.Collection;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

@Service
@RequiredArgsConstructor
public class PostService {

  // 공개 시각이 같은 글이 있어도 순서가 흔들리지 않게 id까지 본다. 날짜 없는 초안은 PostgreSQL 기본 동작으로 맨 앞이다
  private static final Sort LATEST_FIRST = Sort.by(Sort.Direction.DESC, "publishedAt", "id");

  private final PostRepository postRepository;
  private final PostCategoryRepository postCategoryRepository;
  private final PostTagRepository postTagRepository;
  private final StoredFileService storedFileService;
  private final StoredFileUrlResolver storedFileUrlResolver;
  private final Clock clock;

  @Transactional(readOnly = true)
  public PageResponse<PostSummaryResponse> getPublicPosts(PostSearchRequest request) {
    return search(request, PostStatus.PUBLISHED);
  }

  /** status가 null이면 모든 상태를 돌려준다. */
  @Transactional(readOnly = true)
  public PageResponse<PostSummaryResponse> getAllPosts(PostSearchRequest request, PostStatus status) {
    return search(request, status);
  }

  // 초안과 예약은 있다는 사실도 드러나지 않게 없는 글과 똑같이 답한다
  @Transactional(readOnly = true)
  public PostResponse getPublicPost(String slug) {
    Instant now = clock.instant();
    return postRepository.findBySlug(slug)
        .filter(post -> post.statusAt(now) == PostStatus.PUBLISHED)
        .map(post -> toResponse(post, now))
        .orElseThrow(() -> new CustomException(ErrorCode.POST_NOT_FOUND));
  }

  @Transactional(readOnly = true)
  public PostResponse getPost(UUID id) {
    return toResponse(findPost(id), clock.instant());
  }

  @Transactional
  public PostResponse createPost(PostSaveRequest request) {
    return save(new Post(), request);
  }

  @Transactional
  public PostResponse updatePost(UUID id, PostSaveRequest request) {
    return save(findPost(id), request);
  }

  @Transactional
  public void deletePost(UUID id) {
    postRepository.delete(findPost(id));
    postTagRepository.deleteUnused();
  }

  private PageResponse<PostSummaryResponse> search(PostSearchRequest request, PostStatus status) {
    Instant now = clock.instant();
    List<Specification<Post>> conditions = new ArrayList<>();
    if (status != null) {
      conditions.add(PostSpecifications.hasStatus(status, now));
    }
    if (StringUtils.hasText(request.category())) {
      conditions.add(PostSpecifications.inCategory(request.category()));
    }
    if (StringUtils.hasText(request.tag())) {
      conditions.add(PostSpecifications.hasTag(request.tag()));
    }
    if (StringUtils.hasText(request.keyword())) {
      conditions.add(PostSpecifications.containsKeyword(request.keyword()));
    }
    PageRequest pageRequest = PageRequest.of(request.page() - 1, request.size(), LATEST_FIRST);
    return PageResponse.of(
        postRepository.findAll(Specification.allOf(conditions), pageRequest),
        post -> toSummaryResponse(post, now));
  }

  // 조회가 먼저 끝나야 한다. 글을 고친 뒤에 조회하면 그때까지의 변경이 먼저 저장되어 중복 주소를 안내하지 못한다
  private PostResponse save(Post post, PostSaveRequest request) {
    if (postRepository.findBySlug(request.slug()).filter(found -> found != post).isPresent()) {
      throw new CustomException(ErrorCode.POST_SLUG_DUPLICATED);
    }
    PostCategory category = postCategoryRepository.findById(request.categoryId())
        .orElseThrow(() -> new CustomException(ErrorCode.POST_CATEGORY_NOT_SELECTABLE));
    StoredFile coverImage =
        request.coverImageId() == null ? null : storedFileService.getPublicImage(request.coverImageId());
    List<StoredFile> contentImages = findContentImages(request.content());
    Collection<PostTag> tags = findOrCreateTags(request.tags());
    Instant now = clock.instant();

    post.update(
        request.slug(), request.title(), request.summary(), category, tags, coverImage, request.thumbnail());
    post.updateContent(request.content(), contentImages);
    post.updatePublication(request.published(), request.publishedAt(), now);
    Post saved = postRepository.saveAndFlush(post);
    postTagRepository.deleteUnused();
    return toResponse(saved, now);
  }

  private List<StoredFile> findContentImages(String content) {
    Set<UUID> ids = MediaReferences.findFileIds(content);
    List<StoredFile> images = storedFileService.findPublicImages(ids);
    if (images.size() != ids.size()) {
      throw new CustomException(ErrorCode.POST_CONTENT_IMAGE_NOT_FOUND);
    }
    return images;
  }

  // 이미 있는 태그는 처음 쓴 표기를 유지한다
  private Collection<PostTag> findOrCreateTags(List<String> names) {
    Map<String, PostTag> tagsByKey = new LinkedHashMap<>();
    names.forEach(name -> tagsByKey.putIfAbsent(PostTag.keyOf(name), new PostTag(name)));
    postTagRepository.findAllByNameKeyIn(tagsByKey.keySet()).forEach(tag -> tagsByKey.put(tag.getNameKey(), tag));
    return postTagRepository.saveAll(tagsByKey.values());
  }

  private Post findPost(UUID id) {
    return postRepository.findById(id).orElseThrow(() -> new CustomException(ErrorCode.POST_NOT_FOUND));
  }

  private PostSummaryResponse toSummaryResponse(Post post, Instant now) {
    return new PostSummaryResponse(
        post.getId(),
        post.getSlug(),
        post.getTitle(),
        post.getSummary(),
        PostCategorySummary.from(post.getCategory()),
        toTagNames(post),
        post.statusAt(now),
        post.getPublishedAt(),
        post.getUpdatedAt(),
        toImageResponse(post.getCoverImage()),
        post.getThumbnail());
  }

  private PostResponse toResponse(Post post, Instant now) {
    return new PostResponse(
        post.getId(),
        post.getSlug(),
        post.getTitle(),
        post.getSummary(),
        post.getContent(),
        PostCategorySummary.from(post.getCategory()),
        toTagNames(post),
        post.statusAt(now),
        post.getPublishedAt(),
        post.getUpdatedAt(),
        toImageResponse(post.getCoverImage()),
        post.getThumbnail(),
        post.getContentImages().stream().map(this::toImageResponse).toList());
  }

  private List<String> toTagNames(Post post) {
    return post.getTags().stream().map(PostTag::getName).sorted(String.CASE_INSENSITIVE_ORDER).toList();
  }

  private PostImageResponse toImageResponse(StoredFile file) {
    return file == null ? null : new PostImageResponse(
        file.getId(), storedFileUrlResolver.publicUrl(file).orElse(null), file.getWidth(), file.getHeight());
  }
}
