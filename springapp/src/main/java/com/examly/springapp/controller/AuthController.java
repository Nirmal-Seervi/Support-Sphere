package com.examly.springapp.controller;
 
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

<<<<<<< HEAD
=======
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

>>>>>>> 468191c823afad2ecde018748aa25c54410b08e2
import com.examly.springapp.model.LoginDTO;
import com.examly.springapp.model.LoginRequest;
import com.examly.springapp.model.User;
import com.examly.springapp.service.UserService;
<<<<<<< HEAD
 
@RestController
public class AuthController {
 
    @Autowired
    UserService userService;
 
 
    @PostMapping("api/login")
    public ResponseEntity<LoginDTO> loginUser(@RequestBody LoginRequest loginRequest){
        try {
            return new ResponseEntity<>( userService.login(loginRequest),HttpStatusCode.valueOf(200));
           
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatusCode.valueOf(401));
        }
 
=======

@RestController
public class AuthController {

    @Autowired
    UserService userService;


    @PostMapping("api/login")
    public ResponseEntity<?> loginUser(@RequestBody LoginRequest loginRequest){
        try {
            return new ResponseEntity<>( userService.login(loginRequest),HttpStatusCode.valueOf(200));
            
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatusCode.valueOf(401));
        }

>>>>>>> 468191c823afad2ecde018748aa25c54410b08e2
    }
    @PostMapping("api/register")
    public ResponseEntity<?> registerUser(@RequestBody User user){
        try {
            return new ResponseEntity<>( userService.createUser(user),HttpStatusCode.valueOf(201));
<<<<<<< HEAD
           
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatusCode.valueOf(409));
        }
 
    }
 
}
=======
            
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatusCode.valueOf(409));
        }

    }

}
>>>>>>> 468191c823afad2ecde018748aa25c54410b08e2
