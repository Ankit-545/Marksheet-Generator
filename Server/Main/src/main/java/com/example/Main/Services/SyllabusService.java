package com.example.Main.Services;

import com.example.Main.Model.Syllabus;
import jakarta.transaction.Transactional;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public interface SyllabusService {

    @Transactional
    public void saveSyllabus(Syllabus syllabus);
    
    public List<Syllabus> getAllSyllabus();
    
   
    List<Syllabus> getSyllabusByCourseAndAcademicYear(String courseName, String academicYear);
}
