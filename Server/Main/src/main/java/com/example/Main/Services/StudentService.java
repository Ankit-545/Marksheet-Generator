
package com.example.Main.Services;

import com.example.Main.Model.Course;
import com.example.Main.Model.Student;
import com.example.Main.Model.StudentMarks;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public interface StudentService {
  public List<Student> getAllStudentsOf(Course course);

  public Student findByPnr(String pnr);

  public List<Student> saveStudent(List<Student> students);

  // public List<Student> saveByPnr(List<Student> students);

   // 23/2/2025 not required
  //   public void deleteByPnrAndSemAndAcademicYear(Student existingStudent);

    public void saveStudent(StudentMarks esm);

    public void save(Student existingStudent);

    public void delete(Student s);

}
