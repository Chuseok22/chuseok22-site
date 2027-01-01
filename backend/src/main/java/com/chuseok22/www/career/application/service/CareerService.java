package com.chuseok22.www.career.application.service;

import com.chuseok22.www.career.application.dto.request.CareerFeatureRequest;
import com.chuseok22.www.career.application.dto.request.CareerSaveRequest;
import com.chuseok22.www.career.application.dto.response.CareerResponse;
import com.chuseok22.www.career.infrastructure.entity.Career;
import com.chuseok22.www.career.infrastructure.entity.CareerFeature;
import com.chuseok22.www.career.infrastructure.repository.CareerRepository;
import com.chuseok22.www.common.application.exception.CustomException;
import com.chuseok22.www.common.application.exception.ErrorCode;
import com.chuseok22.www.common.application.service.SortOrders;
import java.util.List;
import java.util.UUID;
import java.util.stream.IntStream;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

@Service
@RequiredArgsConstructor
public class CareerService {

  private final CareerRepository careerRepository;

  @Transactional(readOnly = true)
  public List<CareerResponse> getCareers() {
    return careerRepository.findAllByOrderBySortOrder().stream().map(CareerResponse::from).toList();
  }

  @Transactional
  public CareerResponse createCareer(CareerSaveRequest request) {
    Career career = Career.builder()
        .sortOrder(SortOrders.next(careerRepository.findAll()))
        .organization(request.organization())
        .role(request.role())
        .employer(request.employer())
        .period(request.period())
        .features(toFeatures(request.features()))
        .build();
    return CareerResponse.from(careerRepository.save(career));
  }

  @Transactional
  public CareerResponse updateCareer(UUID id, CareerSaveRequest request) {
    Career career = findCareer(id);
    career.update(
        request.organization(), request.role(), request.employer(), request.period(), toFeatures(request.features()));
    return CareerResponse.from(career);
  }

  @Transactional
  public void deleteCareer(UUID id) {
    careerRepository.delete(findCareer(id));
  }

  @Transactional
  public void updateOrder(List<UUID> ids) {
    SortOrders.apply(careerRepository.findAll(), ids);
  }

  private Career findCareer(UUID id) {
    return careerRepository.findById(id)
        .orElseThrow(() -> new CustomException(ErrorCode.CAREER_NOT_FOUND));
  }

  private List<CareerFeature> toFeatures(List<CareerFeatureRequest> requests) {
    return IntStream.range(0, requests.size()).mapToObj(index -> toFeature(index, requests.get(index))).toList();
  }

  private CareerFeature toFeature(int sortOrder, CareerFeatureRequest request) {
    return CareerFeature.builder()
        .sortOrder(sortOrder)
        .title(request.title())
        .body(request.body())
        // 폼의 빈 칸은 "제목 없음"이다
        .statsTitle(StringUtils.hasText(request.statsTitle()) ? request.statsTitle() : null)
        .stats(request.stats() == null ? List.of() : request.stats())
        .accordionRows(request.rows())
        .build();
  }
}
