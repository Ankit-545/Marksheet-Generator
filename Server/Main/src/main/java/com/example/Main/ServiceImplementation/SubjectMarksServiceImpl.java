package com.example.Main.ServiceImplementation;

import com.example.Main.Model.SubjectMarks;
import com.example.Main.Repository.Course.SubjectMarksRepository;
import com.example.Main.Services.SubjectMarksService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class SubjectMarksServiceImpl implements SubjectMarksService {

    @Autowired
    private SubjectMarksRepository subjectMarksRepository;

    @Override
    public SubjectMarks saveSubjectMarks(SubjectMarks subjectMarks) {
        return subjectMarksRepository.save(subjectMarks);
    }

    @Override
    public List<SubjectMarks> getAllSubjectMarks() {
        return subjectMarksRepository.findAll();
    }

    @Override
    public Optional<SubjectMarks> getSubjectMarksById(Long id) {
        return subjectMarksRepository.findById(id);
    }

    @Override
    public void deleteSubjectMarks(Long id) {
        subjectMarksRepository.deleteById(id);
    }
}
