package com.A606.hon_moon.checklist.repository;

import com.A606.hon_moon.checklist.entity.Checklist;
import io.lettuce.core.dynamic.annotation.Param;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Checklist 엔티티에 대한 데이터 접근을 처리하는 JpaRepository
 */
@Repository
public interface ChecklistRepository extends JpaRepository<Checklist, Long> {
    List<Checklist> findByCoupleId(Long coupleId);

    @Query(value = "SELECT uc1.*\n" +
            "FROM user_checklist uc1\n" +
            "LEFT JOIN user_checklist uc2 \n" +
            "    ON uc1.category_id = uc2.category_id AND uc2.couple_id = 2\n" +
            "WHERE uc1.couple_id = 3\n" +
            "  AND uc2.category_id IS NULL",
            nativeQuery = true)
    List<Checklist> findInNC2NotInNC1( // 커플 연동할때, 커플1 정보로 합치기 위해, 커플2에 있고 커플1에 없는 것만 추출
            @Param("coupleId1") Long coupleId1,
            @Param("coupleId2") Long coupleId2
    );
}
