
package com.example.Main.Repository.Course;

import com.example.Main.Model.Syllabus;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;


@Repository
public interface SyllabusRepository extends JpaRepository<Syllabus,Long>{

   // public Optional<Syllabus> findByCourseAndAcademicYear(String course, String academic_year);
    
   // public Optional<Syllabus> findByCourse_AcademicYear(String course, String academicYear);
    
   List<Syllabus> findAllByCourse_NameAndCourse_AcademicYear(String courseName, String academicYear);


}
