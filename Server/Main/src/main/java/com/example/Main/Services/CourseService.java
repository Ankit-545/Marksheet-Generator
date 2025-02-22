package com.example.Main.Services;

import com.example.Main.Model.Course;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public interface CourseService {
    
    public List<Course> getAllCourses() ;

    
    public Course saveCourse(Course course) ;
    

    public Course getCourseByNameAndAcademicYear(String name, String academicYear);
    
    public Course getCourseByName(String name);

    
    public void deleteCourse(Course existingCourse);

   


}


