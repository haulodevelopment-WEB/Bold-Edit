package com.boldedit.service;

import com.boldedit.entity.HomepageSection;
import com.boldedit.repository.HomepageSectionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class HomepageService {

    private final HomepageSectionRepository homepageSectionRepository;

    @Transactional(readOnly = true)
    public HomepageSection getSection(String key) {
        return homepageSectionRepository.findBySectionKey(key).orElse(null);
    }
}
