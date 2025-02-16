
package com.example.Main.ServiceImplementation;


import com.example.Main.Model.StudentMarks;
import com.example.Main.Repository.Course.StudentMarksRepository;
import com.example.Main.Services.StudentMarksService;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;


@Service 
public class StudentMarksServiceImpl implements StudentMarksService {
    
    @Autowired
    StudentMarksRepository studentMarksRepository;
    
    @Override
    public void save(StudentMarks studentMarks){
        studentMarksRepository.save(studentMarks);
    }

    @Override
    @Transactional
    public void delete(StudentMarks sm) {
        sm.setStudent(null);
       studentMarksRepository.delete(sm);
    }
}
