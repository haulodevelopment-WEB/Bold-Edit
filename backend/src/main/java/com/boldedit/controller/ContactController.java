package com.boldedit.controller;

import com.boldedit.entity.ContactMessage;
import com.boldedit.service.ContactService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

@Controller
@RequiredArgsConstructor
public class ContactController {

    private final ContactService contactService;

    @PostMapping("/contact/submit")
    public String submitContact(
            @RequestParam String name,
            @RequestParam String email,
            @RequestParam(required = false) String brand,
            @RequestParam String message,
            RedirectAttributes redirectAttributes) {

        ContactMessage contactMessage = new ContactMessage();
        contactMessage.setName(name);
        contactMessage.setEmail(email);
        contactMessage.setBrandOrCompany(brand);
        contactMessage.setMessage(message);

        contactService.saveMessage(contactMessage);

        redirectAttributes.addFlashAttribute("successMessage", "Your message has been sent successfully.");
        return "redirect:/#contact";
    }
}
