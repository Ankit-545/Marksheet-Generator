

package com.example.Main.Controller;

import com.example.Main.Model.Course;
import com.example.Main.Model.User;
import com.example.Main.Services.CourseService;
import com.example.Main.Services.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/user")
public class UserController {
    
    @Autowired
    private final UserService userService;
    
    private final CourseService courseService;

    public UserController(UserService userService, CourseService courseService) {
        this.userService = userService;
        this.courseService = courseService;
    }

    
    
        // Endpoint to create a new course
    @PostMapping("/create/{course}")
    public ResponseEntity<?> createUser(@RequestBody User user,
            @PathVariable String course) {
        Course existingCourse = courseService.getCourseByName(course);
        user.setCourse(existingCourse);
        User existingUser = userService.getUserByEmail(user.getEmail());
        if (existingUser != null){
            return ResponseEntity.badRequest().body("Email : " + user.getEmail() + " is already registered");
        }
        userService.save(user);
        return ResponseEntity.ok().body("User Registered Successfully");
        }
    
    @GetMapping("/get/{email}")
    public ResponseEntity<?> getUser(@PathVariable String email){
       User requiredUser = userService.getUserByEmail(email); 
       if (requiredUser != null){
           return ResponseEntity.ok(requiredUser); 
              }
       return ResponseEntity.badRequest().body("User with email " + email + " is not registered");
      
    }
    
    
    @GetMapping("/Valid/{email}/{password}")
    public ResponseEntity<?> ValidUser(@PathVariable String email,
            @PathVariable String password){
        User requiredUser = userService.getUserByEmail(email);
       if (requiredUser != null){
            User validUser = userService.getUserByEmailAndPassword(email,password); 
            if(validUser != null){
           
           return ResponseEntity.ok("Login Successfully"); 
              }
            else{
             return ResponseEntity.badRequest().body("Password not matched. Try Again");
            }
       }
       return ResponseEntity.badRequest().body(requiredUser);
      
    }
    
    
    
    
    
}
