package com.examly.springapp.config;
 
<<<<<<< HEAD
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import com.examly.springapp.exceptions.UsernameNotFonpmundException;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.UserRepo; 
@Service
public class MyUserDetailsService implements UserDetailsService {
    @Autowired
    private UserRepo userRepo;
    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFonpmundException {
        User user = userRepo.findByEmail(email);
        if (user == null) {
            throw new UsernameNotFoundException("User not found with Name: " + email);
        }
        return new UserPrinciple(user);
    }
=======

import com.examly.springapp.model.User;
import com.examly.springapp.repository.UserRepo;

import org.springframework.security.core.userdetails.*;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.stereotype.Service;


@Service
public class MyUserDetailsService implements UserDetailsService {

    @Autowired
    private UserRepo userRepo;

    
        @Override
        public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
            
           
                User u = userRepo.findByEmail(email);
            return new org.springframework.security.core.userdetails.User(
            u.getEmail(),
            u.getPassword(),
            List.of(new SimpleGrantedAuthority(u.getUserRole()))
            );
        }
   

>>>>>>> 468191c823afad2ecde018748aa25c54410b08e2
}