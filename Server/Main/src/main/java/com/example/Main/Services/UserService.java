
package com.example.Main.Services;

import com.example.Main.Model.User;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public interface UserService {
    
    public User save(User user);
    
    public List<User> getAllUsers();
    
    public User getUserByEmail(String email);
    
    public User getUserByEmailAndPassword(String email,String password);

    public void deleteUser(User existingUser);
    
    public void sendOTP(User user);
}
