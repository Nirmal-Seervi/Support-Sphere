package com.examly.springapp.service;

import java.nio.file.attribute.UserPrincipal;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.examly.springapp.config.JwtUtils;
import com.examly.springapp.model.LoginDTO;
import com.examly.springapp.model.LoginRequest;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.UserRepo;

@Service
public class UserServiceImpl implements UserService{
    @Autowired
    UserRepo userRepo;

        private AuthenticationManager authenticationManager;
        private final JwtUtils jwtUtils;
        private final PasswordEncoder passwordEncoder;



     public UserServiceImpl(UserRepo userRepo, AuthenticationManager authenticationManager, JwtUtils jwtUtils, PasswordEncoder passwordEncoder) {

            this.userRepo = userRepo;
            this.authenticationManager = authenticationManager;
            this.jwtUtils = jwtUtils;
            this.passwordEncoder = passwordEncoder;

        }

    @Override
    public User createUser(User user) {
        // user.setUserId(Long.parseLong(null));
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        return userRepo.save(user);
    }

     @Override
        public LoginDTO login(LoginRequest loginRequest) {
            // 1) Authenticate using Spring Security (no manual password comparison)
            Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                    loginRequest.getEmail(), 
                    loginRequest.getPassword()
                )
            );
            

            // 2) Set security context (optional but common)
            SecurityContextHolder.getContext().setAuthentication(authentication);

            // 3) Load user for additional info
            User user = userRepo.findByEmail(loginRequest.getEmail());
            if (user == null) {
                // This should rarely happen if authentication passed, but just in case:
                throw new RuntimeException("User not found");
            }

            // 4) Generate JWT (prefer from Authentication or UserDetails)
            String token = jwtUtils.generateToken(user.getEmail(), user.getUserRole(), user.getUserId());

            // 5) Role from DB (or from authorities if you prefer)
            String role = user.getUserRole(); // ensure it's "ROLE_ADMIN" style or convert

            // 6) Build response DTO
            return new LoginDTO(
                token,
                user.getUsername(),
                user.getEmail(),   // or user.getUsername()
                role,
                user.getUserId()
            );
        }

}
