
package com.example.Main.Services;

import com.example.Main.Model.User;
import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Service;

@Service
public interface UserService {
    
    public User save(User user);
    
    public List<User> getAllUsers();
    
    public User getUserByEmail(String email);
    
    public User getUserByEmailAndPassword(String email,String password);

    public Optional<User> deleteUser(User existingUser);
}
