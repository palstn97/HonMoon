package com.A606.hon_moon.checklist.dto;

import com.A606.hon_moon.checklist.entity.Checklist;
import com.A606.hon_moon.checklist.entity.Importance;
import lombok.Getter;
import lombok.Setter;

/**
 * 체크리스트 조회 응답을 위한 DTO
 */
@Getter
@Setter
public class ChecklistResponseDto {
    /**
     * 체크리스트 항목의 고유 ID
     */
    private Long id;
    /**
     * 카테고리의 고유 ID
     */
    private Long categoryId;
    /**
     * 카테고리 이름
     */
    private String categoryName;
    /**
     * 항목 완료 여부
     */
    private Boolean isCompleted;
    /**
     * 항목 중요도
     */
    private Importance importance;

    /**
     * 엔티티를 DTO로 변환하는 생성자
     * @param checklist Checklist 엔티티
     */
    public ChecklistResponseDto(Checklist checklist) {
        this.id = checklist.getId();
        this.categoryId = checklist.getCategory().getId();
        this.categoryName = checklist.getCategory().getName();
        this.isCompleted = checklist.getIsCompleted();
        this.importance = checklist.getImportance();
    }
}
