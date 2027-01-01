package com.chuseok22.www.common.application.dto.request;

import jakarta.validation.constraints.NotNull;
import java.util.List;
import java.util.UUID;

public record OrderUpdateRequest(@NotNull(message = "순서 목록이 필요합니다") List<UUID> ids) {
}
