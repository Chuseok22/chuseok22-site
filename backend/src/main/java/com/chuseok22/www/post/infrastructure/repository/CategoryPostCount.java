package com.chuseok22.www.post.infrastructure.repository;

import java.util.UUID;

public record CategoryPostCount(UUID categoryId, long postCount) {
}
