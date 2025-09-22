package com.A606.hon_moon.global.auth;

import com.A606.hon_moon.user.entity.Couple;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import java.util.Collection;
import java.util.List;

public class CustomUserDetails implements UserDetails {

    private final Couple couple;

    public CustomUserDetails(Couple couple) {
        this.couple = couple;
    }

    public Long getCoupleId() {
        if (couple != null) {
            return couple.getId();
        }
        return null;
    }

    public String getUserKey() {
        if (couple == null) return null;
        return couple.getUserKey();
    }


    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return List.of(new SimpleGrantedAuthority("ROLE_USER")); // 최소 권한 하나는 꼭 리턴해야 함
    }

    @Override
    public String getPassword() {
        if (couple == null) return null;
        return couple.getId().toString();
    }

    @Override
    public String getUsername() {
        if (couple == null) return null;
        return String.valueOf(couple.getId());
    }

    @Override
    public boolean isAccountNonExpired() { return true; }

    @Override
    public boolean isAccountNonLocked() { return true; }

    @Override
    public boolean isCredentialsNonExpired() { return true; }

    @Override
    public boolean isEnabled() { return true; }
}
