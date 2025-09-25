package com.A606.hon_moon.shop.service;

import com.A606.hon_moon.global.common.enums.ErrorCode;
import com.A606.hon_moon.global.common.exception.EntityNotFoundException;
import com.A606.hon_moon.shop.dto.CartResponseDto;
import com.A606.hon_moon.shop.dto.MyVendorResponseDto;
import com.A606.hon_moon.shop.dto.VendorResponseDto;
import com.A606.hon_moon.cart.entity.Cart;
import com.A606.hon_moon.shop.entity.Shop;
import com.A606.hon_moon.cart.repository.CartRepository;
import com.A606.hon_moon.shop.repository.ShopRepository;
import com.A606.hon_moon.user.entity.Couple;
import com.A606.hon_moon.user.repository.CoupleRepository;
import com.A606.hon_moon.cart.entity.SelfCart;
import com.A606.hon_moon.cart.repository.SelfCartRepository;
import com.A606.hon_moon.shop.entity.Confirmation;
import com.A606.hon_moon.shop.repository.ConfirmationRepository;
import com.A606.hon_moon.shop.dto.DecisionRequestDto;
import com.A606.hon_moon.shop.dto.SelfVendorCreateRequestDto;
import com.A606.hon_moon.shop.dto.SelfVendorResponseDto;
import com.A606.hon_moon.shop.dto.ConfirmationResponseDto;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ShopService {

    private final ShopRepository shopRepository;
    private final CartRepository cartRepository;
    private final CoupleRepository coupleRepository;
    private final SelfCartRepository selfCartRepository;
    private final ConfirmationRepository confirmationRepository;

    public List<VendorResponseDto> getVendors() {
        return shopRepository.findAll().stream()
                .map(VendorResponseDto::from)
                .collect(Collectors.toList());
    }

    @Transactional
    public List<CartResponseDto> addShortlist(Long coupleId, Long vendorId) {
        if (cartRepository.existsByCoupleIdAndShopId(coupleId, vendorId)) {
            throw new IllegalArgumentException("이미 추가된 업체입니다.");
        }

        Couple couple = coupleRepository.findById(coupleId)
                .orElseThrow(() -> new EntityNotFoundException(ErrorCode.COUPLE_NOT_FOUND));
        Shop shop = shopRepository.findById(vendorId)
                .orElseThrow(() -> new EntityNotFoundException(ErrorCode.SHOP_NOT_FOUND));

        Cart cart = Cart.builder()
                .couple(couple)
                .shop(shop)
                .build();

        cartRepository.save(cart);

        return cartRepository.findAllByCoupleId(coupleId).stream()
                .map(CartResponseDto::from)
                .collect(Collectors.toList());
    }

    @Transactional
    public List<CartResponseDto> removeShortlist(Long coupleId, Long vendorId) {
        Cart cart = cartRepository.findByCoupleIdAndShopId(coupleId, vendorId)
                .orElseThrow(() -> new IllegalArgumentException("선택 목록에 없는 업체입니다."));

        cartRepository.delete(cart);

        return cartRepository.findAllByCoupleId(coupleId).stream()
                .map(CartResponseDto::from)
                .collect(Collectors.toList());
    }
    
    public List<MyVendorResponseDto> getMyVendors(Long coupleId) {
        List<MyVendorResponseDto> myVendors = new ArrayList<>();

        List<Cart> carts = cartRepository.findAllByCoupleId(coupleId);
        myVendors.addAll(carts.stream()
                .map(MyVendorResponseDto::fromCart)
                .collect(Collectors.toList()));

        List<SelfCart> selfCarts = selfCartRepository.findAllByCoupleId(coupleId);
        myVendors.addAll(selfCarts.stream()
                .map(MyVendorResponseDto::fromSelfCart)
                .collect(Collectors.toList()));

        return myVendors;
    }

    @Transactional
    public void makeDecision(Long coupleId, DecisionRequestDto request) {
        String vendorName = request.getVendorName();

        // 1. Find vendor from both cart and self_cart
        Optional<Cart> cartOpt = cartRepository.findByCoupleIdAndShopName(coupleId, vendorName);
        Optional<SelfCart> selfCartOpt = selfCartRepository.findByCoupleIdAndName(coupleId, vendorName);

        long foundCount = cartOpt.stream().count() + selfCartOpt.stream().count();

        if (foundCount == 0) {
            throw new EntityNotFoundException(ErrorCode.VENDOR_NOT_FOUND);
        }
        if (foundCount > 1) {
            throw new EntityNotFoundException(ErrorCode.DUPLICATE_VENDOR_NAME);
        }

        Long vendorId;
        boolean isSelf;

        if (cartOpt.isPresent()) {
            vendorId = cartOpt.get().getId();
            isSelf = false;
        } else {
            vendorId = selfCartOpt.get().getId();
            isSelf = true;
        }

        // 2. Find existing confirmation or create new
        Confirmation confirmation = confirmationRepository.findByCoupleIdAndCheckId(coupleId, request.getCheckId())
                .orElseGet(() -> {
                    Couple couple = coupleRepository.findById(coupleId)
                            .orElseThrow(() -> new EntityNotFoundException(ErrorCode.COUPLE_NOT_FOUND));
                    return Confirmation.builder()
                            .couple(couple)
                            .checkId(request.getCheckId())
                            .build();
                });

        // 3. Update confirmation details
        confirmation.updateDecision(isSelf, vendorId);

        confirmationRepository.save(confirmation);
    }

    @Transactional
    public SelfVendorResponseDto createSelfVendor(Long coupleId, SelfVendorCreateRequestDto request) {
        Couple couple = coupleRepository.findById(coupleId)
                .orElseThrow(() -> new EntityNotFoundException(ErrorCode.COUPLE_NOT_FOUND));

        SelfCart selfCart = SelfCart.builder()
                .couple(couple)
                .shopName(request.getName())
                .name(request.getName())
                .price(request.getPrice())
                .memo(request.getMemo())
                .type(request.getType())
                .build();

        SelfCart saved = selfCartRepository.save(selfCart);
        return SelfVendorResponseDto.from(saved);
    }

    public List<ConfirmationResponseDto> getConfirmations(Long coupleId) {
        List<Confirmation> confirmations = confirmationRepository.findAllByCoupleId(coupleId);

        return confirmations.stream().map(confirmation -> {
            if (confirmation.getIsSelf()) {
                // 직접 등록한 업체 (SelfCart)
                SelfCart selfCart = selfCartRepository.findById(confirmation.getCartId())
                        .orElse(null); // 혹은 적절한 예외 처리
                if (selfCart == null) return null;
                return ConfirmationResponseDto.builder()
                        .checkId(confirmation.getCheckId())
                        .vendorName(selfCart.getName())
                        .vendorType(selfCart.getType().name())
                        .price(selfCart.getPrice())
                        .memo(selfCart.getMemo())
                        .isSelf(true)
                        .build();
            } else {
                // 시스템 제공 업체 (Cart -> Shop)
                Cart cart = cartRepository.findById(confirmation.getCartId())
                        .orElse(null); // 혹은 적절한 예외 처리
                if (cart == null) return null;
                Shop shop = cart.getShop();
                return ConfirmationResponseDto.builder()
                        .checkId(confirmation.getCheckId())
                        .vendorName(shop.getName())
                        .vendorType(shop.getType().name())
                        .information(shop.getInformation())
                        .isSelf(false)
                        .build();
            }
        }).filter(dto -> dto != null).collect(Collectors.toList());
    }
}
