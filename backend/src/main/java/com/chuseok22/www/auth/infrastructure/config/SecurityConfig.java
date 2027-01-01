package com.chuseok22.www.auth.infrastructure.config;

import jakarta.servlet.DispatcherType;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.convert.converter.Converter;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AbstractAuthenticationToken;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.server.resource.web.BearerTokenResolver;
import org.springframework.security.oauth2.server.resource.web.DefaultBearerTokenResolver;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.servlet.util.matcher.PathPatternRequestMatcher;
import org.springframework.security.web.util.matcher.RequestMatcher;

@Configuration
@RequiredArgsConstructor
public class SecurityConfig {

  private static final String ADMIN_PATTERN = "/api/admin/**";

  private final AuthErrorResponseWriter authErrorResponseWriter;
  private final Converter<Jwt, AbstractAuthenticationToken> jwtAuthenticationConverter;

  @Bean
  public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
    return http
        .csrf(AbstractHttpConfigurer::disable)
        .cors(AbstractHttpConfigurer::disable)
        .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
        // 규칙은 위에서부터 먼저 맞는 것이 이긴다. 순서를 바꾸면 GET /api/admin/**가 공개된다
        .authorizeHttpRequests(authorize -> authorize
            .dispatcherTypeMatchers(DispatcherType.ERROR).permitAll()
            .requestMatchers(HttpMethod.POST, "/api/admin/login", "/api/auth/refresh", "/api/auth/logout")
            .permitAll()
            .requestMatchers(ADMIN_PATTERN).hasRole("ADMIN")
            .requestMatchers(HttpMethod.GET, "/api/**", "/actuator/health", "/media/public/**").permitAll()
            .anyRequest().denyAll())
        .exceptionHandling(handling -> handling
            .authenticationEntryPoint(authErrorResponseWriter)
            .accessDeniedHandler(authErrorResponseWriter))
        .oauth2ResourceServer(resourceServer -> resourceServer
            .bearerTokenResolver(adminOnlyBearerTokenResolver())
            .authenticationEntryPoint(authErrorResponseWriter)
            .accessDeniedHandler(authErrorResponseWriter)
            .jwt(jwt -> jwt.jwtAuthenticationConverter(jwtAuthenticationConverter)))
        .build();
  }

  // 공개·갱신 경로에 만료되거나 잘못된 토큰이 붙어 와도 401이 되지 않게 관리자 경로에서만 해석한다
  private BearerTokenResolver adminOnlyBearerTokenResolver() {
    PathPatternRequestMatcher.Builder matchers = PathPatternRequestMatcher.withDefaults();
    RequestMatcher adminMatcher = matchers.matcher(ADMIN_PATTERN);
    RequestMatcher loginMatcher = matchers.matcher(HttpMethod.POST, "/api/admin/login");
    DefaultBearerTokenResolver delegate = new DefaultBearerTokenResolver();
    // 로그인은 토큰이 없는 요청이라 헤더에 남은 토큰이 있어도 해석하지 않는다
    return request -> adminMatcher.matches(request) && !loginMatcher.matches(request)
        ? delegate.resolve(request)
        : null;
  }
}
