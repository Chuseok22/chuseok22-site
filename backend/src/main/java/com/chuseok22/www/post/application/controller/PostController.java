package com.chuseok22.www.post.application.controller;

import com.chuseok22.www.common.application.dto.response.PageResponse;
import com.chuseok22.www.post.application.dto.request.PostSearchRequest;
import com.chuseok22.www.post.application.dto.response.PostResponse;
import com.chuseok22.www.post.application.dto.response.PostSummaryResponse;
import com.chuseok22.www.post.application.service.PostService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/posts")
@RequiredArgsConstructor
public class PostController {

  private final PostService postService;

  @GetMapping
  public PageResponse<PostSummaryResponse> getPosts(@Valid @ModelAttribute PostSearchRequest request) {
    return postService.getPublicPosts(request);
  }

  @GetMapping("/{slug}")
  public PostResponse getPost(@PathVariable String slug) {
    return postService.getPublicPost(slug);
  }
}
