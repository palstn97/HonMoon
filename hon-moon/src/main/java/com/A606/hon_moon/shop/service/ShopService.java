package com.A606.hon_moon.shop.service;

import com.A606.hon_moon.shop.dto.VendorResponseDto;
import com.A606.hon_moon.shop.repository.ShopRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ShopService {

    private final ShopRepository shopRepository;

    public List<VendorResponseDto> getVendors() {
        return shopRepository.findAll().stream()
                .map(VendorResponseDto::from)
                .collect(Collectors.toList());
    }
}
