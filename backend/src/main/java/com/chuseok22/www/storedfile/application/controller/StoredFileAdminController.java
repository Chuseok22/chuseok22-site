package com.chuseok22.www.storedfile.application.controller;

import com.chuseok22.www.storedfile.application.dto.response.StoredFileResponse;
import com.chuseok22.www.storedfile.application.service.StoredFileService;
import java.io.IOException;
import java.util.List;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/admin/stored-files")
@RequiredArgsConstructor
public class StoredFileAdminController {

  private final StoredFileService storedFileService;

  @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
  @ResponseStatus(HttpStatus.CREATED)
  public StoredFileResponse uploadImage(@RequestPart("file") MultipartFile file) throws IOException {
    return storedFileService.uploadPublicImage(file.getBytes(), file.getOriginalFilename());
  }

  @GetMapping("/unused")
  public List<StoredFileResponse> getUnusedFiles() {
    return storedFileService.getUnusedFiles();
  }

  @DeleteMapping("/{id}")
  @ResponseStatus(HttpStatus.NO_CONTENT)
  public void deleteFile(@PathVariable UUID id) {
    storedFileService.deleteFile(id);
  }
}
