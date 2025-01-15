
package com.example.Main.Configuration;

import com.example.Main.Model.User;

import lombok.ToString;

import java.util.Collection;
import java.util.Collections;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;


@ToString
public class MyUserDetails implements UserDetails{
    
    private User user;

    public MyUserDetails(User user) {
        this.user = user;
    }
    
    

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
   
     return Collections.singleton( new SimpleGrantedAuthority(user.getRole())); 
    }

    @Override
    public String getPassword() {
        return user.getPassword();
    }

    @Override
    public String getUsername() {
     return user.getEmail();
    }

    public String getRole() {
        return user.getRole();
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
    
}
