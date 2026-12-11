package com.boldedit.repository;

import com.boldedit.entity.Brand;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface BrandRepository extends JpaRepository<Brand, Long> {
    Optional<Brand> findBySlug(String slug);

    @Override
    @EntityGraph(attributePaths = {"projects"})
    List<Brand> findAll();
}
