package com.boldedit.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "homepage_sections")
@Getter
@Setter
public class HomepageSection {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String sectionKey; // e.g., "hero_title", "about_text", "philosophy_quote"

    @Column(columnDefinition = "TEXT")
    private String content;

    private String imageUrl; // Optional, if the section involves an image

    @UpdateTimestamp
    private LocalDateTime updatedAt;
}
