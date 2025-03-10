
package com.example.Main.ServiceImplementation;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.Main.Model.Course;
import com.example.Main.Repository.Course.CourseRepository;
import com.example.Main.Services.CourseService;

import jakarta.transaction.Transactional;


@Service
public class CourseServiceImpl implements CourseService {
    
      @Autowired
      private final CourseRepository courseRepository;

    public CourseServiceImpl(CourseRepository courseRepository) {
        this.courseRepository = courseRepository;
    }

    @Override
    public List<Course> getAllCourses() {
        return courseRepository.findAll();
    }

    @Override
    public Course saveCourse(Course course){
        return courseRepository.save(course);
    }


    @Override
    public Course getCourseByNameAndAcademicYear(String name, String academicYear) {
       return courseRepository.findByNameAndAcademicYear(name , academicYear);
    }

    @Override
    public Course getCourseByName(String name) {
     return courseRepository.findByName(name);
    }

    
    @Override
    @Transactional
    public void deleteCourse(Course existingCourse) {
        existingCourse.setSyllabus(null);
        existingCourse.setUser(null);
        courseRepository.delete(existingCourse);
    }
    
}
