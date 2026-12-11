package com.boldedit.repository;

import com.boldedit.entity.PortfolioImage;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PortfolioImageRepository extends JpaRepository<PortfolioImage, Long> {
    List<PortfolioImage> findByPortfolioProjectIdOrderByDisplayOrderAsc(Long portfolioProjectId);
}
