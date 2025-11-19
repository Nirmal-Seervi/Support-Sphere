package com.examly.springapp.config;
 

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
   

}