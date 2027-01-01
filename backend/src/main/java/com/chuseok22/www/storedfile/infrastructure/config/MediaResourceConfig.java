package com.chuseok22.www.storedfile.infrastructure.config;

import com.chuseok22.www.storedfile.infrastructure.properties.MediaProperties;
import java.nio.file.Path;
import java.time.Duration;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.io.FileSystemResource;
import org.springframework.http.CacheControl;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
@RequiredArgsConstructor
public class MediaResourceConfig implements WebMvcConfigurer {

  private final MediaProperties mediaProperties;

  // public 폴더만 연결해 private 키는 주소로 닿을 수 없다. 키를 덮어쓰지 않으므로 오래 캐시해도 된다
  @Override
  public void addResourceHandlers(ResourceHandlerRegistry registry) {
    Path publicRoot = Path.of(mediaProperties.rootPath(), "public").toAbsolutePath();
    registry.addResourceHandler("/media/public/**")
        .addResourceLocations(new FileSystemResource(publicRoot + "/"))
        .setCacheControl(CacheControl.maxAge(Duration.ofDays(365)).cachePublic().immutable());
  }
}
