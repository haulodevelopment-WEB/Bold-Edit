package com.boldedit.service;

import com.boldedit.entity.ServiceItem;
import com.boldedit.repository.ServiceItemRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ServiceItemService {

    private final ServiceItemRepository serviceItemRepository;

    @Transactional(readOnly = true)
    public List<ServiceItem> getAllVisibleServices() {
        return serviceItemRepository.findByIsVisibleTrueOrderByDisplayOrderAsc();
    }
}
