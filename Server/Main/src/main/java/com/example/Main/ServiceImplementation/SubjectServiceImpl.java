package com.example.Main.ServiceImplementation;

import com.example.Main.Model.Subject;
import com.example.Main.Repository.Course.SubjectRepository;
import com.example.Main.Services.SubjectService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class SubjectServiceImpl implements SubjectService {

    @Autowired
    private SubjectRepository subjectRepository;

    @Override
    public Subject saveSubject(Subject subject) {
        return subjectRepository.save(subject);
    }

    @Override
    public List<Subject> getAllSubjects() {
        return subjectRepository.findAll();
    }

    @Override
    public Optional<Subject> getSubjectById(Long id) {
        return subjectRepository.findById(id);
    }

    @Override
    public void deleteSubject(Long id) {
        subjectRepository.deleteById(id);
    }

    @Override
    public List<Subject> getSubjectsByCourseAndAcademicYearAndSemester(String courseName, String academicYear,
            String Name) {
        return subjectRepository
                .findAllBySemester_Syllabus_Course_NameAndSemester_Syllabus_Course_AcademicYearAndSemester_Name(
                        courseName, academicYear, Name);
    }

    @Override
    public String getNameBySubjectCode(String subjectCode) {
           Optional<Subject> subject = subjectRepository.findFirstBySubjectCode(subjectCode);
    return subject.map(Subject::getName).orElse(null);
    }

}
