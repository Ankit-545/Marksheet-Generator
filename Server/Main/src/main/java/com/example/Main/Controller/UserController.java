
package com.example.Main.Controller;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.Main.Model.Course;
import com.example.Main.Model.User;
import com.example.Main.Services.CourseService;
import com.example.Main.Services.JWTService;
import com.example.Main.Services.UserService;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/user")
public class UserController {
    
    @Autowired
    private final UserService userService;
    
    private final CourseService courseService;
    
    @Autowired 
    private final JWTService jwts;
    
    @Autowired
    private final AuthenticationManager authManager;
    
    
    private final BCryptPasswordEncoder encoder ;


    public UserController(UserService userService, CourseService courseService, JWTService jwts, AuthenticationManager authManager, BCryptPasswordEncoder encoder) {
        this.userService = userService;
        this.courseService = courseService;
        this.jwts = jwts;
        this.authManager = authManager;
        this.encoder = encoder;
    }

    @GetMapping("/")
    public String home() {
        System.out.println(encoder.encode("1234"));
        return encoder.encode("1234");    
    }
    
        // Endpoint to create a new course
    @PostMapping("/create/{course}/{academicYear}")
    public ResponseEntity<?> createUser(@RequestBody User user,
            @PathVariable String course,
            @PathVariable String academicYear) {
        Course singleCourse = courseService.getCourseByNameAndAcademicYear(course, academicYear);
          if(singleCourse != null){
         singleCourse.getUser().add(user);
       
        user.getCourse().add(singleCourse);
          }
        User existingUser = userService.getUserByEmail(user.getEmail());
        if (existingUser != null){
            return ResponseEntity.badRequest().body("Email : " + user.getEmail() + " is already registered");
        }
        user.setPassword(encoder.encode(user.getPassword()));
        userService.save(user);
        return ResponseEntity.ok().body("User Registered Successfully");
        }
    

        @GetMapping("/delete/{email}")
        public ResponseEntity<?> deleteUser(
                @PathVariable String email) {                                         
            
            User existingUser = userService.getUserByEmail(email);
            if (existingUser != null){
                userService.deleteUser(existingUser);
                System.out.println("user found : "+ existingUser);
                return ResponseEntity.ok().body("User Deleted successfully");
            }

            return ResponseEntity.badRequest().body("User Not Found");
            }
    
    @GetMapping("/get")
    public ResponseEntity<?> getUsers(){
       List<User> users = userService.getAllUsers(); 
       if (users != null){
           return ResponseEntity.ok(users); 
              }
       return ResponseEntity.badRequest().body("Users Not Found");
      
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
        System.out.println("1");
       if (requiredUser != null){
           Authentication authentication = authManager.authenticate(new UsernamePasswordAuthenticationToken(email,password));
            SecurityContextHolder.getContext().setAuthentication(authentication);
           System.out.println("2");
            if(authentication.isAuthenticated()){
                String role = requiredUser.getRole();
               String token =  jwts.generateToken(email,role);
               System.out.println("3");
                return ResponseEntity.ok(Map.of("token", token, "role", role));
              }
            else{
                System.out.println("4");
             return ResponseEntity.badRequest().body("Password not matched. Try Again");
            }
       }
       System.out.println("5");
       return ResponseEntity.badRequest().body("User is not Registered");
      
    }
    
        @PutMapping("/resetPassword")
    public ResponseEntity<?> reset (@RequestBody Map<String, String> request){
        User requiredUser = userService.getUserByEmail(request.get("email"));
        System.out.println("1");
       if (requiredUser != null){
           // Check if the old password matches the stored password
    if (!encoder.matches(request.get("oldPassword"), requiredUser.getPassword())) {
        return ResponseEntity.badRequest().body("Old password is incorrect");
    }
            
        requiredUser.setPassword(encoder.encode(request.get("newPassword")));
        userService.save(requiredUser);
        return ResponseEntity.ok().body("Password Change Successfully");
            
       }
    
       return ResponseEntity.badRequest().body("User is not Registered");
      
    }

    @PutMapping("/ForgotPassword")
    public ResponseEntity<?> Forgot (@RequestBody Map<String, String> request){
        User requiredUser = userService.getUserByEmail(request.get("email"));
        System.out.println("1");
       if (requiredUser != null){
           // Check if the old password matches the stored password
   
            
        requiredUser.setPassword(encoder.encode(request.get("newPassword")));
        userService.save(requiredUser);
        return ResponseEntity.ok().body("Password Change Successfully");
            
       }
    
       return ResponseEntity.badRequest().body("User is not Registered");
      
    }
    
    
    
        @PostMapping("/send/{email}")
    public ResponseEntity<?> sendOTP(@PathVariable String email) {
        
   User existingUser = userService.getUserByEmail(email);
            if (existingUser != null){
                userService.sendOTP(existingUser);
                return ResponseEntity.ok().body("OTP send to "+ email);
            }

            return ResponseEntity.badRequest().body("User Not Found");
    }

    @PostMapping("/verify/{email}/{otp}")
    public ResponseEntity<?> verifyOTP(@PathVariable String email,@PathVariable String otp) {
         User existingUser = userService.getUserByEmail(email);
            if (existingUser != null){
               if(existingUser.getOtp().equals(otp) ){
                   if(existingUser.getOtpGeneratedTime().isAfter(LocalDateTime.now().minusMinutes(2))){
                       return ResponseEntity.ok().body("OTP verified");
                   }
                   else{
                       return ResponseEntity.badRequest().body("OTP Expired");
                   }
               }
               else{
                   return ResponseEntity.badRequest().body("OTP Invalid");
               }
            }

            return ResponseEntity.badRequest().body("User Not Found");
    }
    
           @GetMapping("/subject/{email}")
    public ResponseEntity<List<String>> getAllSubjectNames(@PathVariable String email) {
         User existingUser = userService.getUserByEmail(email);
         List<String> course = existingUser.getSubject();
        return ResponseEntity.ok(course);
    }
    
              @GetMapping("/subjectCode/{email}")
    public ResponseEntity<List<String>> getAllSubjectCodeNames(@PathVariable String email) {
         User existingUser = userService.getUserByEmail(email);
         List<String> course = existingUser.getSubjectCode();
        return ResponseEntity.ok(course);
    }
    
                  @GetMapping("/course/{email}")
    public ResponseEntity<List<String>> getAllCourseNames(@PathVariable String email) {
         User existingUser = userService.getUserByEmail(email);
         List<Course> course = existingUser.getCourse();
            List<String> courseNames = course.stream()
                                      .map(Course::getName) // Course has a getName() method
                                      .distinct()
                                      .collect(Collectors.toList());
        return ResponseEntity.ok(courseNames);
    }
 
}