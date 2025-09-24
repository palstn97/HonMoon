package com.A606.hon_moon.checklist.repository;

import com.A606.hon_moon.checklist.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Category 엔티티에 대한 데이터 접근을 처리하는 JpaRepository
 */
@Repository
public interface CategoryRepository extends JpaRepository<Category, Long> {
}
