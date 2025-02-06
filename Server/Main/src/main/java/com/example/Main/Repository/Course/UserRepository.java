
package com.example.Main.Repository.Course;

import com.example.Main.Model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;


public interface UserRepository extends JpaRepository<User, Long>{

    public User findByEmail(String email);

    public User findByEmailAndPassword(String email, String password);

    @Modifying
    @Query("DELETE FROM User u WHERE u.email = :email")
    public void deleteByEmail(String email);
    
}
