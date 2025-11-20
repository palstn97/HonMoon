package com.A606.hon_moon.user.service;

import com.A606.hon_moon.budget.entity.Budget;
import com.A606.hon_moon.budget.repository.BudgetRepository;
import com.A606.hon_moon.checklist.dto.ChecklistResponseDto;
import com.A606.hon_moon.checklist.entity.Category;
import com.A606.hon_moon.checklist.entity.Checklist;
import com.A606.hon_moon.checklist.entity.Importance;
import com.A606.hon_moon.checklist.repository.CategoryRepository;
import com.A606.hon_moon.checklist.repository.ChecklistRepository;
import com.A606.hon_moon.global.common.enums.ErrorCode;
import com.A606.hon_moon.global.common.exception.CoupleException;
import com.A606.hon_moon.user.entity.Couple;
import com.A606.hon_moon.user.repository.CoupleRepository;
import com.A606.hon_moon.user.repository.UserRepository;
import com.A606.hon_moon.user.dto.UserRequestDto;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class CoupleService {
    private final CoupleRepository coupleRepository;
    private final CategoryRepository categoryRepository;
    private final ChecklistRepository checklistRepository;
    private final BudgetRepository budgetRepository;

    @Transactional
    public Couple createCouple(UserRequestDto dto, String userKey) {
        Couple couple = coupleRepository.findByRepresentativeEmail(dto.getEmail()).orElse(null);
        if (couple != null) return couple;
        couple = Couple.builder().representativeEmail(dto.getEmail()).userKey(userKey).build(); // 초대자의 이메일을 대표이메일로 설정해서 생성
        return coupleRepository.save(couple);
    }

    @Transactional
    public List<ChecklistResponseDto> createCoupleChecklist(Long[] categoryIdArr, Long coupleId) {
        List<ChecklistResponseDto> result = new ArrayList<>();
        if (categoryIdArr == null || categoryIdArr.length == 0) return result;
        for (Long cateId : categoryIdArr) {
            Category category = categoryRepository.findById(cateId)
                    .orElseThrow(() -> new IllegalArgumentException("Invalid category ID"));

            Couple couple = coupleRepository.findById(coupleId)
                    .orElseThrow(() -> new IllegalArgumentException("Invalid couple ID"));

            Checklist checklist = Checklist.builder()
                    .couple(couple)
                    .category(category)
                    .isCompleted(false)
                    .importance(Importance.REQUIRED)
                    .build();
            checklist = checklistRepository.save(checklist);

            Budget budget = Budget.builder()
                    .checklist(checklist)
                    .couple(couple)
                    .total(0L)
                    .spentAmount(0L)
                    .build();
            budgetRepository.save(budget);

            result.add(new ChecklistResponseDto(checklist));
        }
        return result;
    }

    public Optional<Couple> getCouple(String email) {
        return coupleRepository.findByRepresentativeEmail(email);
    }

    public Optional<Couple> getCouple(long coupleId) {
        return coupleRepository.findById(coupleId);
    }
}