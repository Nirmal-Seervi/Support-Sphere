package com.examly.springapp.service;

import com.examly.springapp.model.LoginDTO;
import com.examly.springapp.model.LoginRequest;
import com.examly.springapp.model.User;

public interface UserService {

   public User createUser(User user);
   public LoginDTO login(LoginRequest loginRequest);
     

}
