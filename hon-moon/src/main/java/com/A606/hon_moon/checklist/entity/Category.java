package com.A606.hon_moon.checklist.entity;

import jakarta.persistence.*;

import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

/**
 * 체크리스트 항목의 카테고리를 나타내는 엔티티
 */
@Entity
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@Table(name = "category")
public class Category {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Long id;

    /**
     * 카테고리 이름 (예: "스튜디오 예약", "드레스 선택")
     */
    @Column(name = "name", nullable = false, length = 100)
    private String name;

    /**
     * 카테고리 타입 (예: WEDDING, STUDIO, DRESS, MAKEUP)
     */
    @Enumerated(EnumType.STRING)
    @Column(name = "type")
    private ItemType type;
}
