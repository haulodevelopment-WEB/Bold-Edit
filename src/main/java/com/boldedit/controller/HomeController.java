package com.boldedit.controller;

import com.boldedit.service.BrandService;
import com.boldedit.service.PortfolioService;
import com.boldedit.service.ServiceItemService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import jakarta.servlet.http.HttpServletRequest;

/**
 * HomeController — serves the main landing page of Bold Edit LLP.
 * All public-facing page routes live here.
 */
@Controller
@RequiredArgsConstructor
public class HomeController {

    private final BrandService brandService;
    private final PortfolioService portfolioService;
    private final ServiceItemService serviceItemService;

    @GetMapping("/")
    public String index(Model model, HttpServletRequest request) {
        // Force session creation early so Thymeleaf's CSRF token generation
        // for the contact form doesn't crash mid-stream (chunked encoding error)
        request.getSession(true);
        model.addAttribute("pageTitle", "Bold Edit LLP — Cinematic Creative Studio");
        model.addAttribute("metaDescription",
                "Bold Edit LLP crafts cinematic storytelling, luxury branding, and creative direction for modern brands.");
        
        model.addAttribute("brands", brandService.getAllBrands());
        model.addAttribute("portfolioProjects", portfolioService.getAllVisibleProjects());
        model.addAttribute("services", serviceItemService.getAllVisibleServices());
        
        return "home";
    }

    @GetMapping("/about")
    public String about(Model model) {
        model.addAttribute("pageTitle", "About — Bold Edit LLP");
        model.addAttribute("metaDescription",
                "Bold Edit LLP is a cinematic creative studio shaping how brands are seen, felt, and remembered.");
        return "about";
    }

    @GetMapping("/services")
    public String services(Model model) {
        model.addAttribute("pageTitle", "Services — Bold Edit LLP");
        model.addAttribute("metaDescription",
                "From luxury branding to cinematic production, Bold Edit LLP builds immersive brand experiences designed to influence, engage and convert.");
        model.addAttribute("services", serviceItemService.getAllVisibleServices());
        return "services";
    }

    @GetMapping("/portfolio")
    public String portfolio(Model model) {
        model.addAttribute("pageTitle", "Portfolio — Bold Edit LLP");
        model.addAttribute("metaDescription",
                "A curated showcase of cinematic storytelling, luxury campaigns, editorial direction and immersive brand experiences.");
        model.addAttribute("projects", portfolioService.getAllVisibleProjects());
        return "portfolio";
    }

    @GetMapping("/contact")
    public String contact(Model model) {
        model.addAttribute("pageTitle", "Contact — Bold Edit LLP");
        model.addAttribute("metaDescription",
                "Start a conversation with Bold Edit LLP. Let's create something cinematic together.");
        return "contact";
    }
}
