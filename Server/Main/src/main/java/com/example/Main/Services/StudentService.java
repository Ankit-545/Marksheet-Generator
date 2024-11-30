
package com.example.Main.Services;

import com.example.Main.Model.Course;
import com.example.Main.Model.Student;
import java.util.List;
import org.springframework.stereotype.Service;

@Service 
public interface StudentService {
     public List<Student> getAllStudentsOf(Course course) ;

     public Student findByPnr(String pnr);
    
    public List<Student> saveStudent(List<Student> students) ;
    
  //  public List<Student> saveByPnr(List<Student> students);
    
    
}
