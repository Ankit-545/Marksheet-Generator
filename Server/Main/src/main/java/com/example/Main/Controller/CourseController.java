package com.example.Main.Controller;

import com.example.Main.Model.Course;
import com.example.Main.Model.Semester;
import com.example.Main.Model.Syllabus;
import com.example.Main.Services.CourseService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.Duration;
import java.time.LocalDateTime;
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

    @GetMapping("/time/{courseName}/{academicYear}/{sem}")
    public ResponseEntity<?> getCourseTime(@PathVariable String courseName, @PathVariable String academicYear, @PathVariable String sem) {
        // Fetch course by name and academic year
        Course course = courseService.getCourseByNameAndAcademicYear(courseName, academicYear);
        if (course == null) {
            return ResponseEntity.badRequest().body("Course not found");
        }
    
        // Initialize variable for the end date of the selected semester
        LocalDateTime endDate = null;
    
        // Loop through the syllabus to find the semester and its end date
        for (Syllabus sy : course.getSyllabus()) {
            for (Semester s : sy.getSemesters()) {
                if (s.getName().equals(sem)) {
                    endDate = s.getEndDate();  // Get the end date of the semester
                }
            }
        }
    
        // Check if the end date is found
        if (endDate == null) {
            return ResponseEntity.badRequest().body("Semester not found");
        }
    
        // Get the current date and time
        LocalDateTime now = LocalDateTime.now();
    
        // Calculate the remaining time until the course end date
        Duration remainingTimeUntilEnd = Duration.between(now, endDate);
    
        // Check if the current time is before the end date
        if (now.isBefore(endDate)) {
            // Format the remaining time until the course ends
            String remainingEndTime = formatDuration(remainingTimeUntilEnd);
            return ResponseEntity.ok("Remaining time until course ends: " + remainingEndTime);
        } else {
            return ResponseEntity.ok("The course has ended.");
        }
    }
    
    // Helper method to format duration as a readable string (e.g., "2 days 5 hours")
    private String formatDuration(Duration duration) {
        long days = duration.toDays();
        long hours = duration.toHours() % 24;
        long minutes = duration.toMinutes() % 60;
    
        StringBuilder sb = new StringBuilder();
    
        if (days > 0) sb.append(days).append(" days ");
        if (hours > 0) sb.append(hours).append(" hours ");
        if (minutes > 0) sb.append(minutes).append(" minutes");
    
        return sb.toString();
    }
      
      @DeleteMapping("/Delete")
    public ResponseEntity<?> deleteCourse(@RequestBody Course course) {
        
         Course existingCourse = courseService.getCourseByNameAndAcademicYear(course.getName(), course.getAcademicYear());
    if (existingCourse == null ) {
        // If a course with the same name and academic year already exists, return a conflict response
        return ResponseEntity.badRequest().body("A course with the name "+course.getName()+ " and academic year "+ course.getAcademicYear() +" does not exists.");
    }
    else{
        courseService.deleteCourse(existingCourse);
        return ResponseEntity.ok().body("Course Deleted Successfully");
        }
    }


}
