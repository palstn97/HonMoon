package com.A606.hon_moon.budget.controller;

import com.A606.hon_moon.budget.dto.BudgetExpenseRequestDto;
import com.A606.hon_moon.budget.dto.BudgetExpenseResponseDto;
import com.A606.hon_moon.budget.dto.BudgetRequestDto;
import com.A606.hon_moon.budget.dto.BudgetResponseDto;
import com.A606.hon_moon.budget.entity.Budget;
import com.A606.hon_moon.budget.entity.BudgetExpense;
import com.A606.hon_moon.budget.service.BudgetService;
import com.A606.hon_moon.checklist.entity.Checklist;
import com.A606.hon_moon.global.common.dto.APIResponse;
import com.A606.hon_moon.global.common.enums.ErrorCode;
import com.A606.hon_moon.global.common.exception.BaseException;
import com.A606.hon_moon.user.dto.InviteRequestDto;
import com.A606.hon_moon.user.entity.Couple;
import com.A606.hon_moon.user.entity.User;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/budget")
@RequiredArgsConstructor
public class BudgetController {

    private final BudgetService budgetService;

    @Operation(summary = "체크리스트 아이디에 해당하는 예산 등록")
    @ApiResponse(responseCode = "200", content = @Content(schema = @Schema(implementation = String.class)))
    @PostMapping("/one")
    public APIResponse<?> createBudget(@RequestBody BudgetRequestDto dto) {
        Budget budget = null;
        try {
            budget = budgetService.createBudget(dto);
        } catch (BaseException e) {
            return APIResponse.ofFail(e.getErrorCode());
        } catch (RuntimeException e) {
            return APIResponse.ofFail(ErrorCode.INTERNAL_SERVER_ERROR);
        }
        return APIResponse.ofSuccess(ErrorCode.CREATED, new BudgetResponseDto(budget));
    }

    @Operation(summary = "체크리스트 아이디에 해당하는 예산 조회")
    @ApiResponse(responseCode = "200", content = @Content(schema = @Schema(implementation = String.class)))
    @GetMapping("/one")
    public APIResponse<?> getBudget(@RequestBody BudgetRequestDto dto) {
        Budget budget = null;
        try {
            budget = budgetService.getBudget(dto.getId());
        } catch (BaseException e) {
            return APIResponse.ofFail(e.getErrorCode());
        } catch (RuntimeException e) {
            return APIResponse.ofFail(ErrorCode.INTERNAL_SERVER_ERROR);
        }
        return APIResponse.ofSuccess(ErrorCode.SUCCESS, budget);
    }

    @Operation(summary = "커플 아이디로 체크리스트별 해당하는 예산의 리스트 조회")
    @ApiResponse(responseCode = "200", content = @Content(schema = @Schema(implementation = String.class)))
    @GetMapping("/list")
    public APIResponse<?> getBudgetList(@RequestBody BudgetRequestDto dto) {
        List<Budget> budgetList = null;
        try {
            budgetList = budgetService.getBudgetList(dto.getCoupleId());
        } catch (BaseException e) {
            return APIResponse.ofFail(e.getErrorCode());
        } catch (RuntimeException e) {
            return APIResponse.ofFail(ErrorCode.INTERNAL_SERVER_ERROR);
        }
        return APIResponse.ofSuccess(ErrorCode.SUCCESS, budgetList);
    }

    @Operation(summary = "체크리스트 아이디에 해당하는 예산 수정")
    @ApiResponse(responseCode = "200", content = @Content(schema = @Schema(implementation = String.class)))
    @PatchMapping("/one")
    public APIResponse<?> updateBudget(@RequestBody BudgetRequestDto dto) {
        Budget budget = null;
        try {
            budget = budgetService.updateBudget(dto);
        } catch (BaseException e) {
            return APIResponse.ofFail(e.getErrorCode());
        }  catch (RuntimeException e) {
            return APIResponse.ofFail(ErrorCode.INTERNAL_SERVER_ERROR);
        }
        return APIResponse.ofSuccess(ErrorCode.SUCCESS, budget);
    }

    @Operation(summary = "체크리스트 아이디에 해당하는 예산 삭제")
    @ApiResponse(responseCode = "200", content = @Content(schema = @Schema(implementation = String.class)))
    @DeleteMapping("/{id}")
    public APIResponse<?> deleteBudget(@PathVariable Long id) {
        try {
            budgetService.deleteBudget(id);
        } catch (BaseException e) {
            return APIResponse.ofFail(e.getErrorCode());
        } catch (RuntimeException e) {
            return APIResponse.ofFail(ErrorCode.INTERNAL_SERVER_ERROR);
        }
        return APIResponse.ofSuccess(ErrorCode.DELETED);
    }

    @Operation(summary = "체크리스트별 예산의 지출내역 등록")
    @ApiResponse(responseCode = "200", content = @Content(schema = @Schema(implementation = String.class)))
    @PostMapping("/expense")
    public APIResponse<?> createBudgetExpense(@RequestBody BudgetExpenseRequestDto dto) {
        BudgetExpense budgetExpense = null;
        try {
            budgetExpense = budgetService.createBudgetExpense(dto);
        } catch (BaseException e) {
            return APIResponse.ofFail(e.getErrorCode());
        } catch (RuntimeException e) {
            return APIResponse.ofFail(ErrorCode.INTERNAL_SERVER_ERROR);
        }
        return APIResponse.ofSuccess(ErrorCode.CREATED, new BudgetExpenseResponseDto(budgetExpense));
    }

    @Operation(summary = "체크리스트별 예산의 지출내역 수정")
    @ApiResponse(responseCode = "200", content = @Content(schema = @Schema(implementation = String.class)))
    @PatchMapping("/expense")
    public APIResponse<?> updateBudgetExpense(@RequestBody BudgetExpenseRequestDto dto) {
        BudgetExpense budgetExpense = null;
        try {
            budgetExpense = budgetService.updateBudgetExpense(dto);
        } catch (BaseException e) {
            return APIResponse.ofFail(e.getErrorCode());
        } catch (RuntimeException e) {
            return APIResponse.ofFail(ErrorCode.INTERNAL_SERVER_ERROR);
        }
        return APIResponse.ofSuccess(ErrorCode.CREATED, new BudgetExpenseResponseDto(budgetExpense));
    }

    @Operation(summary = "체크리스트 아이디에 해당하는 예산 삭제")
    @ApiResponse(responseCode = "200", content = @Content(schema = @Schema(implementation = String.class)))
    @DeleteMapping("/expense/{id}")
    public APIResponse<?> deleteBudgetExpense(@PathVariable Long id) {
        try {
            budgetService.deleteBudgetExpense(id);
        } catch (BaseException e) {
            return APIResponse.ofFail(e.getErrorCode());
        } catch (RuntimeException e) {
            return APIResponse.ofFail(ErrorCode.INTERNAL_SERVER_ERROR);
        }
        return APIResponse.ofSuccess(ErrorCode.DELETED);
    }

    @Operation(summary = "지출내역 아이디에 해당하는 지출내역 단일건 조회")
    @ApiResponse(responseCode = "200", content = @Content(schema = @Schema(implementation = String.class)))
    @GetMapping("/expense/one")
    public APIResponse<?> getBudgetExpense(@RequestBody BudgetExpenseRequestDto dto) {
        BudgetExpense expense = null;
        try {
            expense = budgetService.getBudgetExpense(dto.getId());
        } catch (BaseException e) {
            return APIResponse.ofFail(e.getErrorCode());
        } catch (RuntimeException e) {
            return APIResponse.ofFail(ErrorCode.INTERNAL_SERVER_ERROR);
        }
        return APIResponse.ofSuccess(ErrorCode.SUCCESS, expense);
    }

    @Operation(summary = "예산 아이디에 해당하는 지출내역 리스트 조회")
    @ApiResponse(responseCode = "200", content = @Content(schema = @Schema(implementation = String.class)))
    @GetMapping("/expense/list")
    public APIResponse<?> getBudgetExpenseList(@RequestBody BudgetExpenseRequestDto dto) {
        List<BudgetExpense> expenseList = null;
        try {
            expenseList = budgetService.getBudgetExpenseList(dto.getBudgetId());
        } catch (BaseException e) {
            return APIResponse.ofFail(e.getErrorCode());
        } catch (RuntimeException e) {
            return APIResponse.ofFail(ErrorCode.INTERNAL_SERVER_ERROR);
        }
        return APIResponse.ofSuccess(ErrorCode.SUCCESS, expenseList);
    }

}
