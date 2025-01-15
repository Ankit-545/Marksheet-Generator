package com.example.Main.Controller;

import com.example.Main.Model.Course;

import com.example.Main.Services.CourseService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.stream.Collectors;
import org.springframework.beans.factory.annotation.Autowired;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/courses")
public class CourseController {

    @Autowired
    private final CourseService courseService;


    public CourseController(CourseService courseService ) {
        this.courseService = courseService;
    }

    
    
    
    // Endpoint to create a new course
    // @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/create")
    public ResponseEntity<?> createCourse(@RequestBody Course course) {
        
         Course existingCourse = courseService.getCourseByNameAndAcademicYear(course.getName(), course.getAcademicYear());
    if (existingCourse != null ) {
        // If a course with the same name and academic year already exists, return a conflict response
        return ResponseEntity.badRequest().body("A course with the same name and academic year already exists.");
    }
    else{
        Course savedCourse = courseService.saveCourse(course);
        return ResponseEntity.ok(savedCourse);
        }
    }
   
       @GetMapping("/name")
    public ResponseEntity<List<String>> getAllCourseNames() {
        List<Course> courses = courseService.getAllCourses();
        List<String> courseNames = courses.stream()
                                      .map(Course::getName) // Course has a getName() method
                                      .distinct()
                                      .collect(Collectors.toList());
        return ResponseEntity.ok(courseNames);
    }

    
    @GetMapping("/year")
    public ResponseEntity<List<String>> getAllAcademicYears() {
        List<Course> courses = courseService.getAllCourses();
        List<String> academicYears = courses.stream()
                                       .map(course -> course.getAcademicYear())
                                       .distinct()  // This removes duplicates
                                       .collect(Collectors.toList());
        return ResponseEntity.ok(academicYears);
    }
    
      
   

}
