package com.chuseok22.www.post.application.controller;

import com.chuseok22.www.post.application.dto.response.PostCategoryResponse;
import com.chuseok22.www.post.application.service.PostCategoryService;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/post-categories")
@RequiredArgsConstructor
public class PostCategoryController {

  private final PostCategoryService postCategoryService;

  @GetMapping
  public List<PostCategoryResponse> getCategories() {
    return postCategoryService.getPublicCategories();
  }
}
