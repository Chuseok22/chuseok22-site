package com.chuseok22.www.award.application.service;

import com.chuseok22.www.award.application.dto.request.AwardSaveRequest;
import com.chuseok22.www.award.application.dto.response.AwardResponse;
import com.chuseok22.www.award.application.dto.response.AwardYearResponse;
import com.chuseok22.www.award.infrastructure.entity.Award;
import com.chuseok22.www.award.infrastructure.repository.AwardRepository;
import com.chuseok22.www.common.application.exception.CustomException;
import com.chuseok22.www.common.application.exception.ErrorCode;
import com.chuseok22.www.common.application.service.SortOrders;
import java.util.List;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AwardService {

  private final AwardRepository awardRepository;

  @Transactional(readOnly = true)
  public List<AwardYearResponse> getAwards() {
    return AwardYearResponse.groupByYear(awardRepository.findAllByOrderBySortOrder());
  }

  @Transactional
  public AwardResponse createAward(AwardSaveRequest request) {
    Award award = Award.builder()
        .sortOrder(SortOrders.next(awardRepository.findAll()))
        .year(request.year())
        .title(request.title())
        .description(request.description())
        .source(request.source())
        .date(request.date())
        .build();
    return AwardResponse.from(awardRepository.save(award));
  }

  @Transactional
  public AwardResponse updateAward(UUID id, AwardSaveRequest request) {
    Award award = findAward(id);
    award.update(
        request.year(), request.title(), request.description(), request.source(), request.date());
    return AwardResponse.from(award);
  }

  @Transactional
  public void deleteAward(UUID id) {
    awardRepository.delete(findAward(id));
  }

  @Transactional
  public void updateOrder(List<UUID> ids) {
    SortOrders.apply(awardRepository.findAll(), ids);
  }

  private Award findAward(UUID id) {
    return awardRepository.findById(id)
        .orElseThrow(() -> new CustomException(ErrorCode.AWARD_NOT_FOUND));
  }
}
