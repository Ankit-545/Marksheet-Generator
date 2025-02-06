
package com.example.Main.ServiceImplementation;
import com.example.Main.EmailTemplate;
import com.example.Main.Model.User;
import com.example.Main.Repository.Course.UserRepository;
import com.example.Main.Services.UserService;
import jakarta.transaction.Transactional;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.Random;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UserServiceImpl implements UserService{

    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private EmailTemplate emailTemplate ;
    
    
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
    public void deleteUser(User existingUser) {
        System.out.println(existingUser.getEmail());
            // Remove associations first
    existingUser.getCourse().clear();  // Remove courses linked to user
    userRepository.save(existingUser); // Update to detach from courses

        userRepository.deleteByEmail(existingUser.getEmail());
       
    }
    
    
    @Override
    public void sendOTP(User user) {
         Random random = new Random();
        int randomNumber = random.nextInt(100000, 999999);
        emailTemplate.sendOTP(user.getEmail(),Integer.toString(randomNumber));
        user.setOtp(Integer.toString(randomNumber));
        user.setOtpGeneratedTime(LocalDateTime.now());
        userRepository.save(user);
        
    }
    
}
