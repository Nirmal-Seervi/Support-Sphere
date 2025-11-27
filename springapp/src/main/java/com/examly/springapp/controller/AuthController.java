package com.examly.springapp.controller;
 
import java.security.SecureRandom;
import java.util.Map;
import java.util.Random;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.examly.springapp.model.LoginDTO;
import com.examly.springapp.model.LoginRequest;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.UserRepo;
import com.examly.springapp.service.EmailService;
import com.examly.springapp.service.OtpCacheService;
import com.examly.springapp.service.UserService;

@RestController
public class AuthController {

    @Autowired
    UserService userService;

    @Autowired
    OtpCacheService otpCacheService;

     @Autowired
     EmailService emailService;

     @Autowired
     UserRepo userRepo;

     @Autowired
     PasswordEncoder passwordEncoder;

     private static final SecureRandom secureRandom = new SecureRandom();

     @PostMapping("/api/register")
     public ResponseEntity<?> registerStep1(@RequestBody User user) {
 
         // Check if email already exists in DB
         if (userRepo.findByEmail(user.getEmail()) != null) {
             return ResponseEntity.status(409)
                     .body(Map.of("error", "Email already registered"));
         }
 
         // Generate OTP
         String otp = String.format("%06d", secureRandom.nextInt(999999));
 
         // Store user + OTP in memory only (NOT in DB yet)
         otpCacheService.storeTempUser(user.getEmail(), user);
         otpCacheService.storeOtp(user.getEmail(), otp);
 
         // Send OTP email
         emailService.sendOtp(user.getEmail(), otp);
 
         return ResponseEntity.ok(
                 Map.of("message", "OTP sent successfully to " + user.getEmail())
         );
     }

     @PostMapping("/api/verify-otp")
     public ResponseEntity<?> verifyAndCompleteRegistration(@RequestBody Map<String, String> req) {
         String email = req.get("email");
         String otp = req.get("otp");
 
         if (otpCacheService.verifyOtp(email, otp)) {
             User tempUser = otpCacheService.getTempUser(email);
 
             if (tempUser != null) {
                 // NOW SAVE TO DATABASE
                 tempUser.setPassword(passwordEncoder.encode(tempUser.getPassword()));
                 userRepo.save(tempUser);
 
                 // Clean up cache
                 otpCacheService.removeTempUser(email);
 
                 return ResponseEntity.ok(
                         Map.of("message", "Registration successful! You can now login.")
                 );
             }
         }
 
         return ResponseEntity.status(400)
                 .body(Map.of("error", "Invalid or expired OTP"));
     }

    // STEP 3: Login → NO OTP CHECK HERE (only password)
    @PostMapping("/api/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        try {
            LoginDTO response = userService.login(request);  // your existing login logic
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.status(401)
                    .body(Map.of("error", "Invalid email or password"));
        }
    }

}
