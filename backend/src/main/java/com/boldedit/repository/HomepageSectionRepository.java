package com.boldedit.repository;

import com.boldedit.entity.HomepageSection;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface HomepageSectionRepository extends JpaRepository<HomepageSection, Long> {
    Optional<HomepageSection> findBySectionKey(String sectionKey);
}
