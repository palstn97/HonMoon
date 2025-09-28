package com.A606.hon_moon.checklist.service;

import com.A606.hon_moon.budget.entity.Budget;
import com.A606.hon_moon.budget.repository.BudgetRepository;
import com.A606.hon_moon.checklist.dto.ChecklistRequestDto;
import com.A606.hon_moon.checklist.dto.ChecklistResponseDto;
import com.A606.hon_moon.checklist.entity.Checklist;
import com.A606.hon_moon.checklist.entity.Category;
import com.A606.hon_moon.checklist.repository.ChecklistRepository;
import com.A606.hon_moon.checklist.repository.CategoryRepository;
import com.A606.hon_moon.user.entity.Couple;
import com.A606.hon_moon.user.repository.CoupleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ChecklistService {

    private final ChecklistRepository checklistRepository;
    private final CategoryRepository categoryRepository;
    private final CoupleRepository coupleRepository;
    private final BudgetRepository budgetRepository;

    // 체크리스트 항목 생성
    @Transactional
    public ChecklistResponseDto createChecklist(ChecklistRequestDto requestDto, Long coupleId) {
        Category category = categoryRepository.findById(requestDto.getCategoryId())
                .orElseThrow(() -> new IllegalArgumentException("Invalid category ID"));
        
        Couple couple = coupleRepository.findById(coupleId)
                .orElseThrow(() -> new IllegalArgumentException("Invalid couple ID"));
        
        Checklist checklist = Checklist.builder()
                .couple(couple)
                .category(category)
                .isCompleted(requestDto.getIsCompleted())
                .importance(requestDto.getImportance())
                .build();
        Checklist savedChecklist = checklistRepository.save(checklist);

        Budget budget = Budget.builder()
                .checklist(checklist)
                .couple(couple)
                .total(0L)
                .spentAmount(0L)
                .build();
        budgetRepository.save(budget);
        return new ChecklistResponseDto(savedChecklist);
    }

    // 특정 커플의 모든 체크리스트 항목 조회
    @Transactional(readOnly = true)
    public List<ChecklistResponseDto> getChecklistsByCouple(Long coupleId) {
        List<Checklist> checklists = checklistRepository.findByCoupleId(coupleId);
        return checklists.stream()
                .map(ChecklistResponseDto::new)
                .collect(Collectors.toList());
    }

    // 체크리스트 항목 수정
    @Transactional
    public ChecklistResponseDto updateChecklist(Long id, ChecklistRequestDto requestDto) {
        Checklist checklist = checklistRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Invalid checklist ID"));
        
        Category category = categoryRepository.findById(requestDto.getCategoryId())
                .orElseThrow(() -> new IllegalArgumentException("Invalid category ID"));
        
        checklist.update(category, requestDto.getIsCompleted(), requestDto.getImportance());
        return new ChecklistResponseDto(checklist);
    }

    // 체크리스트 항목 삭제
    @Transactional
    public void deleteChecklist(Long id) {
        Checklist checklist = checklistRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Invalid checklist ID"));
        
        checklistRepository.delete(checklist);
    }
}
