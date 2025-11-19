package com.examly.springapp.config;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.function.Function;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm; 

@Service
public class JwtUtils {
    private static final String SECRET_KEY = "1234567uikasfdmnqwertyuioasdfghjkzx4d5678u9esxdrcvtb"; 
    
    public String generateToken(String email, String userRole, long userId) {
        Map<String, Object> claims = new HashMap<>();
        claims.put("role","ROLE_"+userRole);
        claims.put("userId", userId);

        return Jwts.builder()
                .setClaims(claims)
                .setSubject(email)
                .setIssuedAt(new Date(System.currentTimeMillis()))
                .setExpiration(new Date(System.currentTimeMillis() + 1000 * 60 * 60)) 
                .signWith(SignatureAlgorithm.HS256,SECRET_KEY)
                .compact();
    }
    public Claims extractAllClaims(String token) {
        return Jwts.parser()
                .setSigningKey(SECRET_KEY)
                .parseClaimsJws(token)
                .getBody();
    }
    public<T> T extractClaim(String token, Function<Claims, T> claimsResolver) {
        Claims claims = extractAllClaims(token);
        return claimsResolver.apply(claims);
    }
    public String extractemail(String token){
        return extractClaim(token,Claims::getSubject);
    }
    public boolean validateToken(String token, String email) {
        String extractedemail = extractClaim(token, Claims::getSubject);
        return extractedemail.equals(email) && !isTokenExpired(token);
    }
    private boolean isTokenExpired(String token) {
        Date expiration = extractClaim(token, Claims::getExpiration);
        return expiration.before(new Date());
    }
}