package com.A606.hon_moon.checklist.dto;

import com.A606.hon_moon.checklist.entity.Importance;
import lombok.Getter;
import lombok.Setter;

/**
 * 체크리스트 생성 및 수정을 위한 요청 DTO
 */
@Getter
@Setter
public class ChecklistRequestDto {
    /**
     * 매핑될 카테고리의 고유 ID
     */
    private Long categoryId;
    /**
     * 항목 완료 여부
     */
    private Boolean isCompleted;
    /**
     * 항목 중요도
     */
    private Importance importance;
}
