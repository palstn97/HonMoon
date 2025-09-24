package com.A606.hon_moon.shop.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ConfirmationResponseDto {
    private Long checkId;       // 체크리스트 항목 ID
    private String vendorName;  // 업체 이름
    private String vendorType;  // 업체 종류 (카테고리)
    private Integer price;      // 가격 (직접 등록한 경우)
    private String memo;        // 메모 (직접 등록한 경우)
    private String information; // 업체 상세 정보 (시스템 제공 업체)
    private boolean isSelf;     // 직접 등록한 업체 여부
}
