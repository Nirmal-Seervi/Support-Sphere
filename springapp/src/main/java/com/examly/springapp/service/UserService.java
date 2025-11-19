package com.examly.springapp.service;

import com.examly.springapp.model.LoginDTO;
import com.examly.springapp.model.LoginRequest;
import com.examly.springapp.model.User;

public interface UserService {

   public User createUser(User user);
<<<<<<< HEAD
   LoginDTO login(LoginRequest loginRequest);
=======
   public LoginDTO login(LoginRequest loginRequest);
     

>>>>>>> 468191c823afad2ecde018748aa25c54410b08e2
}
