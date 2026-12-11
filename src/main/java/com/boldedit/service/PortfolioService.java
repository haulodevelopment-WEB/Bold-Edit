package com.boldedit.service;

import com.boldedit.entity.PortfolioProject;
import com.boldedit.repository.PortfolioProjectRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PortfolioService {

    private final PortfolioProjectRepository portfolioProjectRepository;

    @Transactional(readOnly = true)
    public List<PortfolioProject> getAllVisibleProjects() {
        return portfolioProjectRepository.findByIsVisibleTrueOrderByDisplayOrderAsc();
    }

    @Transactional(readOnly = true)
    public List<PortfolioProject> getFeaturedProjects() {
        return portfolioProjectRepository.findByIsFeaturedTrueAndIsVisibleTrueOrderByDisplayOrderAsc();
    }

    @Transactional(readOnly = true)
    public PortfolioProject getProjectBySlug(String slug) {
        return portfolioProjectRepository.findBySlug(slug)
                .orElseThrow(() -> new RuntimeException("Project not found with slug: " + slug));
    }

    @Transactional(readOnly = true)
    public PortfolioProject getProjectById(Long id) {
        return portfolioProjectRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Project not found with id: " + id));
    }

    @Transactional
    public PortfolioProject saveProject(PortfolioProject project) {
        return portfolioProjectRepository.save(project);
    }

    @Transactional
    public void deleteProject(Long id) {
        portfolioProjectRepository.deleteById(id);
    }
}
