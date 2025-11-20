package com.examly.springapp.config;
import java.io.IOException;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {
    @Autowired
    private JwtUtils jwtUtil;

    @Autowired
    private UserDetailsService userDetailService;

    // @Override
    // protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
    //         throws ServletException, IOException {
    //     String authHeader = request.getHeader("Authorization");
    //     String token = null;
    //     String username = null;
    //     if (authHeader != null && authHeader.startsWith("Bearer")) {
    //         token = authHeader.substring(7);
    //         username = jwtUtil.extractemail(token);
    //     }
    //     System.out.println("Request Path: " + request.getServletPath());
    //     if (username != null && SecurityContextHolder.getContext().getAuthentication() == null) {
    //         UserDetails userDetails = userDetailService.loadUserByUsername(username);
    //         if (jwtUtil.validateToken(token, userDetails.getUsername())) {
    //             UsernamePasswordAuthenticationToken authenticationToken =
    //                     new UsernamePasswordAuthenticationToken(userDetails, null, userDetails.getAuthorities());

    //             authenticationToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
    //             SecurityContextHolder.getContext().setAuthentication(authenticationToken);
    //         } else {
    //             response.sendError(HttpServletResponse.SC_UNAUTHORIZED, "Invalid JWT token");

    //             return;

    //         }
    //     }
    //     filterChain.doFilter(request, response);
    // }

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain) throws ServletException, IOException {
    
        String authHeader = request.getHeader("Authorization");
        String token = null;
        String username = null;
    
        try {
            if (authHeader != null && authHeader.startsWith("Bearer ")) {
                token = authHeader.substring(7);
                username = jwtUtil.extractemail(token); // subject = email
            }
    
            // Proceed only if we have a username and no existing authentication
            if (username != null && SecurityContextHolder.getContext().getAuthentication() == null) {
                UserDetails userDetails = userDetailService.loadUserByUsername(username);
    
                // Validate token (signature, expiry, subject/email match)
                if (jwtUtil.validateToken(token, userDetails.getUsername())) {
    
                    // ✅ Read ROLE from JWT and use it as authorities
                    // e.g., "ROLE_MANAGER"
                    // String role = jwtUtil.extractAllClaims(token).get("role", String.class);
    
                    // You can also support multiple roles if you store an array claim:
                    // List<String> roles = jwtUtil.extractAllClaims(token).get("roles", List.class);
                    // var authorities = roles.stream()
                    //     .map(SimpleGrantedAuthority::new)
                    //     .collect(Collectors.toList());
    
                    // var authorities = List.of(new org.springframework.security.core.authority.SimpleGrantedAuthority(role));
    
                    // Build Authentication with JWT authorities
                    UsernamePasswordAuthenticationToken authenticationToken =
                            new UsernamePasswordAuthenticationToken(userDetails, null, userDetails.getAuthorities());
    
                    authenticationToken.setDetails(new org.springframework.security.web.authentication.WebAuthenticationDetailsSource().buildDetails(request));
                    SecurityContextHolder.getContext().setAuthentication(authenticationToken);
                } else {
                    // Token present but invalid
                    response.sendError(HttpServletResponse.SC_UNAUTHORIZED, "Invalid JWT token");
                    return;
                }
            }
        } catch (io.jsonwebtoken.ExpiredJwtException ex) {
            response.sendError(HttpServletResponse.SC_UNAUTHORIZED, "Token expired");
            return;
        } catch (io.jsonwebtoken.JwtException ex) {
            response.sendError(HttpServletResponse.SC_UNAUTHORIZED, "Invalid token");
            return;
        } catch (Exception ex) {
            response.sendError(HttpServletResponse.SC_UNAUTHORIZED, "Authentication error");
            return;
        }
    
        // Continue filter chain
        filterChain.doFilter(request, response);
    }
   

}