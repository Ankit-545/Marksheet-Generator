
package com.example.Main.Repository.Course;

import com.example.Main.Model.User;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;


public interface UserRepository extends JpaRepository<User, Long>{

    public User findByEmail(String email);

    public User findByEmailAndPassword(String email, String password);

    public Optional<User>
         deleteByEmail(String email);
    
}
