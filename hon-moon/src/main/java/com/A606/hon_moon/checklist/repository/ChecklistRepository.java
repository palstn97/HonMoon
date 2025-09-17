package com.A606.hon_moon.checklist.repository;

import com.A606.hon_moon.checklist.entity.Checklist;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Checklist 엔티티에 대한 데이터 접근을 처리하는 JpaRepository
 */
@Repository
public interface ChecklistRepository extends JpaRepository<Checklist, Long> {
    List<Checklist> findByCoupleId(Long coupleId);
}
