
package com.example.Main.Repository.Course;

import com.example.Main.Model.Course;
import com.example.Main.Model.Student;
import com.example.Main.Model.StudentMarks;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {

    public List<Student> getStudentByCourse(Course course);

    // public List<Student> saveByPnr(List<Student> student);

    public Student findByPnr(String pnr);

    public void save(StudentMarks esm);

    public Student findFirstByPnr(String pnr);

}
