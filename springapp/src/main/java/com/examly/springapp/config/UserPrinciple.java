package com.examly.springapp.config;
<<<<<<< HEAD
=======

>>>>>>> 468191c823afad2ecde018748aa25c54410b08e2
import java.util.ArrayList;
import java.util.Collection;
import java.util.List;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import com.examly.springapp.model.User;
public class UserPrinciple implements UserDetails { 
    private User user;
    public UserPrinciple(User user){
        this.user = user;
    } 
    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        List<GrantedAuthority> l = new ArrayList<>();
        l.add(new SimpleGrantedAuthority("ROLE_"+user.getUserRole().toUpperCase()));
        return l;
    }
    @Override
    public String getPassword() {
        return user.getPassword();
    }
    @Override
    public String getUsername() {
        return user.getUsername();
    }
    @Override
    public boolean isAccountNonExpired() {
        return true;
    }
    @Override
    public boolean isAccountNonLocked() {
        return true;
    }
    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }
    
    @Override
    public boolean isEnabled() {
        return true;
    }
<<<<<<< HEAD
}
=======
}
>>>>>>> 468191c823afad2ecde018748aa25c54410b08e2
