package com.examly.springapp.service;

import java.util.concurrent.TimeUnit;

import org.springframework.stereotype.Service;

import com.examly.springapp.model.User;
import com.google.common.cache.Cache;
import com.google.common.cache.CacheBuilder;

@Service
public class OtpCacheService {

    // OTP cache (5 minutes)
    private final Cache<String, String> otpCache = CacheBuilder.newBuilder()
            .expireAfterWrite(5, TimeUnit.MINUTES)
            .build();

    // Temporary user storage (10 minutes)
    private final Cache<String, User> tempUserCache = CacheBuilder.newBuilder()
            .expireAfterWrite(10, TimeUnit.MINUTES)
            .build();

    public void storeOtp(String email, String otp) {
        otpCache.put(email, otp);
    }

    public void storeTempUser(String email, User user) {
        tempUserCache.put(email, user);
    }

    public User getTempUser(String email) {
        return tempUserCache.getIfPresent(email);
    }

    public void removeTempUser(String email) {
        tempUserCache.invalidate(email);
        otpCache.invalidate(email);
    }

    public boolean verifyOtp(String email, String otp) {
        String stored = otpCache.getIfPresent(email);
        if (stored != null && stored.equals(otp)) {
            otpCache.invalidate(email);
            return true;
        }
        return false;
    }
}