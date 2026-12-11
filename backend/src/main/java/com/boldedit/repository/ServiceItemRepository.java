package com.boldedit.repository;

import com.boldedit.entity.ServiceItem;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface ServiceItemRepository extends JpaRepository<ServiceItem, Long> {
    Optional<ServiceItem> findBySlug(String slug);
    List<ServiceItem> findByIsVisibleTrueOrderByDisplayOrderAsc();
}
