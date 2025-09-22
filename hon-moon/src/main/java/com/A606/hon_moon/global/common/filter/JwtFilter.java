package com.A606.hon_moon.global.common.filter;


import com.A606.hon_moon.global.auth.CustomUserDetails;
import com.A606.hon_moon.global.common.util.JwtUtil;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;
import java.io.IOException;

@Component
public class JwtFilter extends OncePerRequestFilter {
    private final JwtUtil jwtUtil;
    private final UserDetailsService userDetailsService;

    public JwtFilter(JwtUtil jwtUtil, UserDetailsService userDetailsService) {
        this.jwtUtil = jwtUtil;
        this.userDetailsService = userDetailsService;
    }

    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) throws ServletException {
        String uri = request.getRequestURI();
        // shop 모듈(벤더) API는 JWT 필터 건너뛰기
        return uri != null && uri.startsWith("/api/vendors");
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response,
                                    FilterChain filterChain) throws ServletException, IOException {
        final String authHeader = request.getHeader("Authorization");
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            filterChain.doFilter(request, response);
            return;
        }

        final String token = authHeader.substring(7);
        String coupleIdStr;

        try {//만료되거나 변조된 토큰이면 예외 발생해서 바로 터질 수 있으므로 try-catch
            if (!jwtUtil.validateToken(token)) {
                filterChain.doFilter(request, response);
                return;
            }
            coupleIdStr = jwtUtil.getUsernameFromToken(token);
        } catch (Exception e) {
            logger.warn("JWT 토큰 검증 실패: "+e.getMessage());
            filterChain.doFilter(request, response);
            return;
        }

        if (coupleIdStr != null && SecurityContextHolder.getContext().getAuthentication() == null) {
            // 토큰이 유효할 때만 UserDetails 조회
            CustomUserDetails userDetails = (CustomUserDetails) userDetailsService.loadUserByUsername(coupleIdStr);

            if (jwtUtil.validateToken(token)) {
                UsernamePasswordAuthenticationToken authToken =
                        new UsernamePasswordAuthenticationToken(userDetails, null, userDetails.getAuthorities());

                // JWT로 인증 성공한 authToken에 request 관련 부가 정보(IP, session 등) 담는다(누가 어떤 IP에서, 어떤 세션으로 요청했는지 인증에 추가 정보를 남김)
                authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));

                SecurityContextHolder.getContext().setAuthentication(authToken);
            }
        }

        filterChain.doFilter(request, response);
    }
}
