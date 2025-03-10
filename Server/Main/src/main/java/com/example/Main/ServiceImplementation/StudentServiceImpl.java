
package com.example.Main.ServiceImplementation;

import com.example.Main.Model.Course;
import com.example.Main.Model.Student;
import com.example.Main.Model.StudentMarks;
import com.example.Main.Repository.Course.StudentRepository;
import com.example.Main.Services.StudentService;
import jakarta.transaction.Transactional;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class StudentServiceImpl implements StudentService {

    @Autowired
    private StudentRepository studentRepository;

    @Override
    public List<Student> getAllStudentsOf(Course course) {
        return studentRepository.getStudentByCourse(course);
    }

    @Override
    public List<Student> saveStudent(List<Student> students) {

        return studentRepository.saveAll(students);
    }

    @Override
    public Student findByPnr(String pnr) {
        return studentRepository.findFirstByPnr(pnr);
    }

   

    @Override
    public void saveStudent(StudentMarks esm) {
        studentRepository.save(esm);
    }

    @Override
    public void save(Student existingStudent) {
            studentRepository.save(existingStudent);
    }

    @Override
    public void delete(Student s) {
        s.setMarks(null);
        s.setCourse(null);
        s.getCG().clear();
        s.getCreditPoints().clear();
        s.getGrandObtained().clear();
        s.getGrandTotal().clear();
        s.getMarksheet().clear();
        s.getResult().clear();
        s.getSem().clear();
        s.getSGPI().clear();
        studentRepository.delete(s);    
    }

}
