package com.A606.hon_moon.checklist.controller;

import com.A606.hon_moon.checklist.dto.ChecklistRequestDto;
import com.A606.hon_moon.checklist.dto.ChecklistResponseDto;
import com.A606.hon_moon.checklist.service.ChecklistService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/checklist")
@RequiredArgsConstructor
public class ChecklistController {

    private final ChecklistService checklistService;

    // 체크리스트 항목 생성
    @PostMapping
    public ResponseEntity<ChecklistResponseDto> createChecklist(
            @RequestBody ChecklistRequestDto requestDto,
            @RequestParam("coupleId") Long coupleId) {
        ChecklistResponseDto responseDto = checklistService.createChecklist(requestDto, coupleId);
        return ResponseEntity.ok(responseDto);
    }

    // 특정 커플의 체크리스트 항목 조회
    @GetMapping
    public ResponseEntity<List<ChecklistResponseDto>> getChecklistsByCouple(@RequestParam Long coupleId) {
        List<ChecklistResponseDto> responseDtos = checklistService.getChecklistsByCouple(coupleId);
        return ResponseEntity.ok(responseDtos);
    }

    // 체크리스트 항목 수정
    @PutMapping("/{id}")
    public ResponseEntity<ChecklistResponseDto> updateChecklist(
            @PathVariable Long id,
            @RequestBody ChecklistRequestDto requestDto) {
        ChecklistResponseDto responseDto = checklistService.updateChecklist(id, requestDto);
        return ResponseEntity.ok(responseDto);
    }

    // 체크리스트 항목 삭제
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteChecklist(@PathVariable Long id) {
        checklistService.deleteChecklist(id);
        return ResponseEntity.noContent().build();
    }
}
