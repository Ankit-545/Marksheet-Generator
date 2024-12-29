
package com.example.Main.Repository.Course;


import com.example.Main.Model.Course;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CourseRepository extends JpaRepository<Course, Long> {

    public Course findByNameAndAcademicYear(String name, String academicYear);
    // You can define custom query methods here if needed

    public Course findByName(String name);
    
  
}
