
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
    public Student findByPnrAndSem(String pnr, String Sem) {
        return studentRepository.findByPnrAndSem(pnr, Sem);
    }

    @Override
    @Transactional
    public void deleteByPnrAndSemAndAcademicYear(Student existingStudent) {
        studentRepository.deleteByPnrAndSemAndAcademicYear(existingStudent.getPnr(),existingStudent.getSem(),existingStudent.getAcademicYear());
    }

    @Override
    public void saveStudent(StudentMarks esm) {
        studentRepository.save(esm);
    }

}
