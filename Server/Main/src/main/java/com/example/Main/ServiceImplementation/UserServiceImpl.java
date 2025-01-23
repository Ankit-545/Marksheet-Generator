
package com.example.Main.ServiceImplementation;
import com.example.Main.Model.User;
import com.example.Main.Repository.Course.UserRepository;
import com.example.Main.Services.UserService;
import jakarta.transaction.Transactional;
import java.util.List;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UserServiceImpl implements UserService{

    @Autowired
    private UserRepository userRepository;
    
    @Override
    public User save(User user) {
        return userRepository.save(user);
    }

    @Override
    public User getUserByEmail(String email) {
       return userRepository.findByEmail(email);
    }

    @Override
    public User getUserByEmailAndPassword(String email, String password) {
     return userRepository.findByEmailAndPassword(email,password);
    }

    @Override
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @Override
    @Transactional
    public Optional<User> deleteUser(User existingUser) {
        return userRepository.deleteByEmail(existingUser.getEmail());
       
    }
    
}
