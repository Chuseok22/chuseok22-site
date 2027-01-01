package com.chuseok22.www.post.application.controller;

import com.chuseok22.www.common.application.dto.request.OrderUpdateRequest;
import com.chuseok22.www.post.application.dto.request.PostCategorySaveRequest;
import com.chuseok22.www.post.application.dto.response.PostCategoryResponse;
import com.chuseok22.www.post.application.dto.response.PostCategorySummary;
import com.chuseok22.www.post.application.service.PostCategoryService;
import jakarta.validation.Valid;
import java.util.List;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin/post-categories")
@RequiredArgsConstructor
public class PostCategoryAdminController {

  private final PostCategoryService postCategoryService;

  @GetMapping
  public List<PostCategoryResponse> getCategories() {
    return postCategoryService.getAllCategories();
  }

  @PostMapping
  @ResponseStatus(HttpStatus.CREATED)
  public PostCategorySummary createCategory(@Valid @RequestBody PostCategorySaveRequest request) {
    return postCategoryService.createCategory(request);
  }

  @PutMapping("/{id}")
  public PostCategorySummary updateCategory(
      @PathVariable UUID id, @Valid @RequestBody PostCategorySaveRequest request) {
    return postCategoryService.updateCategory(id, request);
  }

  @DeleteMapping("/{id}")
  @ResponseStatus(HttpStatus.NO_CONTENT)
  public void deleteCategory(@PathVariable UUID id) {
    postCategoryService.deleteCategory(id);
  }

  @PutMapping("/order")
  @ResponseStatus(HttpStatus.NO_CONTENT)
  public void updateOrder(@Valid @RequestBody OrderUpdateRequest request) {
    postCategoryService.updateOrder(request.ids());
  }
}
