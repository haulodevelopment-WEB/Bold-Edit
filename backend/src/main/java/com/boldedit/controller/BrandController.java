package com.boldedit.controller;

import com.boldedit.entity.Brand;
import com.boldedit.service.BrandService;
import com.boldedit.service.PortfolioService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

/**
 * BrandController — placeholder for future brand-specific routes.
 * Will serve individual brand portfolio pages and brand-related API endpoints.
 */
@Controller
@RequiredArgsConstructor
public class BrandController {

    private final BrandService brandService;
    private final PortfolioService portfolioService;

    @GetMapping("/brands/{slug}")
    public String brandDetail(@PathVariable String slug, Model model) {
        Brand brand = brandService.getBrandBySlug(slug);
        model.addAttribute("brand", brand);
        model.addAttribute("projects", portfolioService.getAllVisibleProjects().stream()
                .filter(p -> p.getBrand() != null && p.getBrand().getId().equals(brand.getId()))
                .toList());
        return "brand-detail";
    }
}
