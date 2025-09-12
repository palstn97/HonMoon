package com.A606.hon_moon.cart.service;

import com.A606.hon_moon.cart.repository.CartRepository;
import com.A606.hon_moon.cart.repository.SelfCartRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class CartService {

    private final CartRepository cartRepository;
    private final SelfCartRepository selfCartRepository;

}
