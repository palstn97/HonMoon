package com.A606.hon_moon.checklist.controller;

import com.A606.hon_moon.checklist.dto.ChecklistRequestDto;
import com.A606.hon_moon.checklist.dto.ChecklistResponseDto;
import com.A606.hon_moon.checklist.service.ChecklistService;
import com.A606.hon_moon.user.dto.UserResponseDto;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.ArraySchema;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/checklist")
@RequiredArgsConstructor
public class ChecklistController {

    private final ChecklistService checklistService;

    // 체크리스트 항목 생성
    @PostMapping
    @Operation(summary = "체크리스트 항목 생성")
    @ApiResponse(responseCode = "200", content = @Content(schema = @Schema(implementation = ChecklistResponseDto.class)))
    public ResponseEntity<ChecklistResponseDto> createChecklist(
            @RequestBody ChecklistRequestDto requestDto,
            @AuthenticationPrincipal Authentication authentication) {
        Long coupleId = Long.parseLong(authentication.getName());
        ChecklistResponseDto responseDto = checklistService.createChecklist(requestDto, coupleId);
        return ResponseEntity.ok(responseDto);
    }

    // 특정 커플의 체크리스트 항목 조회
    @GetMapping 
    @Operation(summary = "체크리스트 항목 조회")
    @ApiResponse(responseCode = "200",
            content = @Content(
                    mediaType = "application/json",
                    array = @ArraySchema(schema = @Schema(implementation = ChecklistResponseDto.class))
            )
    )public ResponseEntity<List<ChecklistResponseDto>> getChecklistsByCouple(@AuthenticationPrincipal Authentication authentication) {
        Long coupleId = Long.parseLong(authentication.getName());
        List<ChecklistResponseDto> responseDtos = checklistService.getChecklistsByCouple(coupleId);
        return ResponseEntity.ok(responseDtos);
    }

    // 체크리스트 항목 수정
    @PutMapping("/{id}")
    @Operation(summary = "체크리스트 항목 수정")
    @ApiResponse(responseCode = "200", content = @Content(schema = @Schema(implementation = ChecklistResponseDto.class)))
    public ResponseEntity<ChecklistResponseDto> updateChecklist(
            @PathVariable Long id,
            @RequestBody ChecklistRequestDto requestDto) {
        ChecklistResponseDto responseDto = checklistService.updateChecklist(id, requestDto);
        return ResponseEntity.ok(responseDto);
    }

    // 체크리스트 항목 삭제
    @DeleteMapping("/{id}")
    @Operation(summary = "체크리스트 항목 삭제")
    @ApiResponse(responseCode = "200", content = @Content(schema = @Schema(oneOf = {Void.class})))
    public ResponseEntity<Void> deleteChecklist(@PathVariable Long id) {
        checklistService.deleteChecklist(id);
        return ResponseEntity.noContent().build();
    }
}
