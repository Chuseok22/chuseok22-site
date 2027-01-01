package com.chuseok22.www.approach.application.service;

import com.chuseok22.www.approach.application.dto.request.ApproachSaveRequest;
import com.chuseok22.www.approach.application.dto.response.ApproachResponse;
import com.chuseok22.www.approach.infrastructure.entity.Approach;
import com.chuseok22.www.approach.infrastructure.repository.ApproachRepository;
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
public class ApproachService {

  private final ApproachRepository approachRepository;

  @Transactional(readOnly = true)
  public List<ApproachResponse> getApproaches() {
    return approachRepository.findAllByOrderBySortOrder().stream().map(ApproachResponse::from).toList();
  }

  @Transactional
  public ApproachResponse createApproach(ApproachSaveRequest request) {
    Approach approach = Approach.builder()
        .sortOrder(SortOrders.next(approachRepository.findAll()))
        .title(request.title())
        .body(request.body())
        .build();
    return ApproachResponse.from(approachRepository.save(approach));
  }

  @Transactional
  public ApproachResponse updateApproach(UUID id, ApproachSaveRequest request) {
    Approach approach = findApproach(id);
    approach.update(request.title(), request.body());
    return ApproachResponse.from(approach);
  }

  @Transactional
  public void deleteApproach(UUID id) {
    approachRepository.delete(findApproach(id));
  }

  @Transactional
  public void updateOrder(List<UUID> ids) {
    SortOrders.apply(approachRepository.findAll(), ids);
  }

  private Approach findApproach(UUID id) {
    return approachRepository.findById(id)
        .orElseThrow(() -> new CustomException(ErrorCode.APPROACH_NOT_FOUND));
  }
}
