package com.chuseok22.www.background.application.service;

import com.chuseok22.www.background.application.dto.request.RecordGroupSaveRequest;
import com.chuseok22.www.background.application.dto.request.RecordRowRequest;
import com.chuseok22.www.background.application.dto.response.RecordGroupResponse;
import com.chuseok22.www.background.infrastructure.entity.RecordGroup;
import com.chuseok22.www.background.infrastructure.entity.RecordRow;
import com.chuseok22.www.background.infrastructure.repository.RecordGroupRepository;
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
public class RecordGroupService {

  private final RecordGroupRepository recordGroupRepository;

  @Transactional(readOnly = true)
  public List<RecordGroupResponse> getGroups() {
    return recordGroupRepository.findAllByOrderBySortOrder().stream().map(RecordGroupResponse::from).toList();
  }

  @Transactional
  public RecordGroupResponse createGroup(RecordGroupSaveRequest request) {
    RecordGroup group = RecordGroup.builder()
        .sortOrder(SortOrders.next(recordGroupRepository.findAll()))
        .title(request.title())
        .rows(toRows(request.rows()))
        .build();
    return RecordGroupResponse.from(recordGroupRepository.save(group));
  }

  @Transactional
  public RecordGroupResponse updateGroup(UUID id, RecordGroupSaveRequest request) {
    RecordGroup group = findGroup(id);
    group.update(request.title(), toRows(request.rows()));
    return RecordGroupResponse.from(group);
  }

  @Transactional
  public void deleteGroup(UUID id) {
    recordGroupRepository.delete(findGroup(id));
  }

  @Transactional
  public void updateOrder(List<UUID> ids) {
    SortOrders.apply(recordGroupRepository.findAll(), ids);
  }

  private RecordGroup findGroup(UUID id) {
    return recordGroupRepository.findById(id)
        .orElseThrow(() -> new CustomException(ErrorCode.RECORD_GROUP_NOT_FOUND));
  }

  private List<RecordRow> toRows(List<RecordRowRequest> requests) {
    return IntStream.range(0, requests.size()).mapToObj(index -> toRow(index, requests.get(index))).toList();
  }

  private RecordRow toRow(int sortOrder, RecordRowRequest request) {
    return RecordRow.builder()
        .sortOrder(sortOrder)
        .period(request.period())
        .title(request.title())
        // 폼의 빈 칸은 "설명 없음"이다
        .description(StringUtils.hasText(request.description()) ? request.description() : null)
        .build();
  }
}
