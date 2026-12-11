package com.boldedit.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "settings")
@Getter
@Setter
public class Settings {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String settingKey; // e.g., "site_title", "contact_email", "instagram_url"

    @Column(columnDefinition = "TEXT")
    private String settingValue;

    @UpdateTimestamp
    private LocalDateTime updatedAt;
}
