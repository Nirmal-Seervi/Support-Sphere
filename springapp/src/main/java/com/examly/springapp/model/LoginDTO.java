package com.examly.springapp.model;
<<<<<<< HEAD
=======


>>>>>>> 468191c823afad2ecde018748aa25c54410b08e2
public class LoginDTO {

   private String token;
   private String username;
   private String email;
   private String userRole;
   private long userId;



   public String getToken() {
    return token;
   }
   public void setToken(String token) {
    this.token = token;
   }
   public String getUsername() {
    return username;
   }
   public void setUsername(String username) {
    this.username = username;
   }
   public String getUserRole() {
    return userRole;
   }
   public void setUserRole(String userRole) {
    this.userRole = userRole;
   }
   public long getUserId() {
    return userId;
   }
   public void setUserId(long userId) {
    this.userId = userId;
   }
   
   public String getEmail() {
      return email;
   }
   public void setEmail(String email) {
      this.email = email;
   }
   public LoginDTO() {
   }
   public LoginDTO(String token, String username, String email, String userRole, long userId) {
      this.token = token;
      this.username = username;
      this.email = email;
      this.userRole = userRole;
      this.userId = userId;
   }
   
   
   
}
