package com.example.Main.Services;

import com.example.Main.Model.SubjectMarks;
import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Service;

@Service
public interface SubjectMarksService {
    
    public SubjectMarks saveSubjectMarks(SubjectMarks subjectMarks);
    
    public List<SubjectMarks> getAllSubjectMarks();
   
    public Optional<SubjectMarks> getSubjectMarksById(Long id);
   
    public void deleteSubjectMarks(Long id);
}
