
package com.example.Main.Services;

import com.example.Main.Model.Course;
import com.example.Main.Model.Student;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public interface StudentService {
  public List<Student> getAllStudentsOf(Course course);

  public Student findByPnrAndSem(String pnr, String Sem);

  public List<Student> saveStudent(List<Student> students);

  // public List<Student> saveByPnr(List<Student> students);

    public void deleteByPnrAndSemAndAcademicYear(Student existingStudent);

}
