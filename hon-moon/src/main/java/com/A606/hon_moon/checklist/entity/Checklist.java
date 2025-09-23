package com.A606.hon_moon.checklist.entity;

import com.A606.hon_moon.user.entity.Couple;

import jakarta.persistence.*;

import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

/**
 * 사용자의 체크리스트 항목을 나타내는 엔티티
 */
@Entity
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
@Builder
@Table(name = "user_checklist")
public class Checklist {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Long id;

    /**
     * 해당 체크리스트를 소유한 커플
     */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "couple_id")
    private Couple couple;

    /**
     * 체크리스트 항목이 속한 카테고리
     */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "category_id")
    private Category category;

    /**
     * 항목 완료 여부
     */
    @Column(name = "is_completed")
    private Boolean isCompleted;

    /**
     * 항목의 중요도 (예: 필수, 중요, 선택)
     */
    @Enumerated(EnumType.STRING)
    @Column(name = "importance")
    private Importance importance;

    public void update(Category category, Boolean isCompleted, Importance importance) {
        this.category = category;
        this.isCompleted = isCompleted;
        this.importance = importance;
    }
}
