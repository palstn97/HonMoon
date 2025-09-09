package com.A606.hon_moon;

import org.junit.jupiter.api.Test;
import com.A606.hon_moon.user.service.UserService; // UserService 실제 위치에 맞게
import org.mockito.Mockito;

class HonMoonApplicationTests {

    @Test
    void contextLoads() {
        UserService userService = Mockito.mock(UserService.class);
        // userService 사용 테스트
    }
}

