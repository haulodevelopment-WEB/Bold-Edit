package com.boldedit.repository;

import com.boldedit.entity.PortfolioProject;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface PortfolioProjectRepository extends JpaRepository<PortfolioProject, Long> {
    @EntityGraph(attributePaths = {"brand"})
    Optional<PortfolioProject> findBySlug(String slug);
    
    @EntityGraph(attributePaths = {"brand"})
    List<PortfolioProject> findByIsVisibleTrueOrderByDisplayOrderAsc();
    
    @EntityGraph(attributePaths = {"brand"})
    List<PortfolioProject> findByIsFeaturedTrueAndIsVisibleTrueOrderByDisplayOrderAsc();
    
    @EntityGraph(attributePaths = {"brand"})
    List<PortfolioProject> findByBrandIdOrderByDisplayOrderAsc(Long brandId);
}
