package com.boldedit.controller;

import com.boldedit.entity.PortfolioProject;
import com.boldedit.service.PortfolioService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@Controller
@RequiredArgsConstructor
public class PortfolioController {

    private final PortfolioService portfolioService;

    @GetMapping("/portfolio/{slug}")
    public String projectDetail(@PathVariable String slug, Model model) {
        PortfolioProject project = portfolioService.getProjectBySlug(slug);
        model.addAttribute("project", project);
        return "project-detail";
    }
}
