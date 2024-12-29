
package com.example.Main.Services;

import com.example.Main.Model.User;
import org.springframework.stereotype.Service;

@Service
public interface UserService {
    
    public User save(User user);
    
    public User getUserByEmail(String email);
    
    public User getUserByEmailAndPassword(String email,String password);
}
