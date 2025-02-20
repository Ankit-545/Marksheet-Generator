package com.example.Main.ServiceImplementation;

import com.example.Main.Model.Semester;
import com.example.Main.Repository.Course.SemesterRepository;
import com.example.Main.Services.SemesterService;
import jakarta.transaction.Transactional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class SemesterServiceImpl implements SemesterService {

    @Autowired
    private SemesterRepository semesterRepository;


    @Override
    public Semester saveSemester(Semester semester) {
        return semesterRepository.save(semester);
    }

    @Override
    public List<Semester> getAllSemesters() {
        return semesterRepository.findAll();
    }

    @Override
    public Optional<Semester> getSemesterById(Long id) {
        return semesterRepository.findById(id);
    }

    @Override
    public void deleteSemester(Long id) {
        semesterRepository.deleteById(id);
    }

    @Override
    @Transactional
    public void deleteSemester(Semester semester) {
            semester.setSyllabus(null);
           semesterRepository.delete(semester);
    }
      
}
