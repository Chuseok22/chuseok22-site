package com.chuseok22.www.post.application.controller;

import com.chuseok22.www.common.application.dto.response.PageResponse;
import com.chuseok22.www.post.application.dto.request.PostSaveRequest;
import com.chuseok22.www.post.application.dto.request.PostSearchRequest;
import com.chuseok22.www.post.application.dto.response.PostResponse;
import com.chuseok22.www.post.application.dto.response.PostSummaryResponse;
import com.chuseok22.www.post.application.service.PostService;
import com.chuseok22.www.post.core.constant.PostStatus;
import jakarta.validation.Valid;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin/posts")
@RequiredArgsConstructor
public class PostAdminController {

  private final PostService postService;

  @GetMapping
  public PageResponse<PostSummaryResponse> getPosts(
      @Valid @ModelAttribute PostSearchRequest request, @RequestParam(required = false) PostStatus status) {
    return postService.getAllPosts(request, status);
  }

  @GetMapping("/{id}")
  public PostResponse getPost(@PathVariable UUID id) {
    return postService.getPost(id);
  }

  @PostMapping
  @ResponseStatus(HttpStatus.CREATED)
  public PostResponse createPost(@Valid @RequestBody PostSaveRequest request) {
    return postService.createPost(request);
  }

  @PutMapping("/{id}")
  public PostResponse updatePost(@PathVariable UUID id, @Valid @RequestBody PostSaveRequest request) {
    return postService.updatePost(id, request);
  }

  @DeleteMapping("/{id}")
  @ResponseStatus(HttpStatus.NO_CONTENT)
  public void deletePost(@PathVariable UUID id) {
    postService.deletePost(id);
  }
}
