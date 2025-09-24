package com.A606.hon_moon.budget.controller;

import com.A606.hon_moon.budget.dto.BudgetRequestDto;
import com.A606.hon_moon.budget.dto.BudgetResponseDto;
import com.A606.hon_moon.budget.entity.Budget;
import com.A606.hon_moon.budget.service.BudgetService;
import com.A606.hon_moon.global.common.dto.APIResponse;
import com.A606.hon_moon.global.common.enums.ErrorCode;
import com.A606.hon_moon.global.common.exception.BaseException;
import com.A606.hon_moon.user.dto.InviteRequestDto;
import com.A606.hon_moon.user.entity.User;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/budget")
@RequiredArgsConstructor
public class BudgetController {

    private final BudgetService budgetService;

    @Operation(summary = "")
    @ApiResponse(responseCode = "200", content = @Content(schema = @Schema(implementation = String.class)))
    @PostMapping("/one")
    public APIResponse<?> createBudget(@RequestBody BudgetRequestDto dto) {
        Budget budget = budgetService.createBudget(dto);
        try {

        } catch (BaseException e) {
            return APIResponse.ofFail(e.getErrorCode());
        } catch (RuntimeException e) {
            return APIResponse.ofFail(ErrorCode.INTERNAL_SERVER_ERROR);
        }
        return APIResponse.ofSuccess(ErrorCode.CREATED, new BudgetResponseDto(budget));
    }

    @Operation(summary = "")
    @ApiResponse(responseCode = "200", content = @Content(schema = @Schema(implementation = String.class)))
    @GetMapping("/one")
    public APIResponse<?> getBudget(@RequestBody BudgetRequestDto dto) {
        Budget budget = null;
        try {
            budget = budgetService.getBudget(dto.getId()).orElseThrow(() -> new BaseException(ErrorCode.INTERNAL_SERVER_ERROR,"등록된 예산이 없습니다."));

        } catch (BaseException e) {
            return APIResponse.ofFail(e.getErrorCode());
        } catch (RuntimeException e) {
            return APIResponse.ofFail(ErrorCode.INTERNAL_SERVER_ERROR);
        }
        return APIResponse.ofSuccess(ErrorCode.SUCCESS, budget);
    }

    @Operation(summary = "")
    @ApiResponse(responseCode = "200", content = @Content(schema = @Schema(implementation = String.class)))
    @PatchMapping("/one")
    public APIResponse<?> updateBudget(@RequestBody BudgetRequestDto dto) {
        try {

        } catch (BaseException e) {
            return APIResponse.ofFail(e.getErrorCode());
        } catch (RuntimeException e) {
            return APIResponse.ofFail(ErrorCode.INTERNAL_SERVER_ERROR);
        }
        return null;
    }

    @Operation(summary = "")
    @ApiResponse(responseCode = "200", content = @Content(schema = @Schema(implementation = String.class)))
    @DeleteMapping("/one")
    public APIResponse<?> deleteBudget(@RequestBody BudgetRequestDto dto) {
        try {

        } catch (BaseException e) {
            return APIResponse.ofFail(e.getErrorCode());
        } catch (RuntimeException e) {
            return APIResponse.ofFail(ErrorCode.INTERNAL_SERVER_ERROR);
        }
        return null;
    }

}
