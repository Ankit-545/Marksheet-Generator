package com.example.Main.Services;

import com.example.Main.Model.Subject;
import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Service;

@Service
public interface SubjectService {

   public Subject saveSubject(Subject subject);

   public List<Subject> getAllSubjects();

   public Optional<Subject> getSubjectById(Long id);

   public void deleteSubject(Long id);

   List<Subject> getSubjectsByCourseAndAcademicYearAndSemester(String courseName, String academicYear, String Name);

   public String getNameBySubjectCode(String subjectCode);

}
