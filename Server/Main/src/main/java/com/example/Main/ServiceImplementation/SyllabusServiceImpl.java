
package com.example.Main.ServiceImplementation;

import com.example.Main.Model.Course;
import com.example.Main.Model.Syllabus;
import com.example.Main.Repository.Course.CourseRepository;
import com.example.Main.Repository.Course.SyllabusRepository;
import com.example.Main.Services.SyllabusService;
import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Service;

@Service
public class SyllabusServiceImpl implements SyllabusService{
    
    private final CourseRepository courseRepository ;
    private final SyllabusRepository syllabusRepository ;

    public SyllabusServiceImpl(CourseRepository courseRepository, SyllabusRepository syllabusRepository) {
        this.courseRepository = courseRepository;
        this.syllabusRepository = syllabusRepository;
    }
    
    
 

    @Override
    public void saveSyllabus(Syllabus syllabus) {
        syllabusRepository.save(syllabus);
    }

    @Override
    public List<Syllabus> getAllSyllabus() {
    return syllabusRepository.findAll();
    }



      @Override
    public List<Syllabus> getSyllabusByCourseAndAcademicYear(String courseName, String academicYear) {
        return syllabusRepository.findAllByCourse_NameAndCourse_AcademicYear(courseName, academicYear);
    }
    
}
