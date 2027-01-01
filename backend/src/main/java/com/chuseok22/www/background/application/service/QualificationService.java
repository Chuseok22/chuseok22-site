package com.chuseok22.www.background.application.service;

import com.chuseok22.www.background.application.dto.request.QualificationSaveRequest;
import com.chuseok22.www.background.application.dto.response.QualificationResponse;
import com.chuseok22.www.background.infrastructure.entity.Qualification;
import com.chuseok22.www.background.infrastructure.repository.QualificationRepository;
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
public class QualificationService {

  private final QualificationRepository qualificationRepository;

  @Transactional(readOnly = true)
  public List<QualificationResponse> getQualifications() {
    return qualificationRepository.findAllByOrderBySortOrder().stream().map(QualificationResponse::from).toList();
  }

  @Transactional
  public QualificationResponse createQualification(QualificationSaveRequest request) {
    Qualification qualification = Qualification.builder()
        .sortOrder(SortOrders.next(qualificationRepository.findAll()))
        .name(request.name())
        .description(request.description())
        .issuer(request.issuer())
        .date(request.date())
        .build();
    return QualificationResponse.from(qualificationRepository.save(qualification));
  }

  @Transactional
  public QualificationResponse updateQualification(UUID id, QualificationSaveRequest request) {
    Qualification qualification = findQualification(id);
    qualification.update(request.name(), request.description(), request.issuer(), request.date());
    return QualificationResponse.from(qualification);
  }

  @Transactional
  public void deleteQualification(UUID id) {
    qualificationRepository.delete(findQualification(id));
  }

  @Transactional
  public void updateOrder(List<UUID> ids) {
    SortOrders.apply(qualificationRepository.findAll(), ids);
  }

  private Qualification findQualification(UUID id) {
    return qualificationRepository.findById(id)
        .orElseThrow(() -> new CustomException(ErrorCode.QUALIFICATION_NOT_FOUND));
  }
}
