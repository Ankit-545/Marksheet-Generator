
package com.example.Main.Repository.Course;

import com.example.Main.Model.Subject;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SubjectRepository extends JpaRepository<Subject, Long> {
  List<Subject> findAllBySemester_Syllabus_Course_NameAndSemester_Syllabus_Course_AcademicYearAndSemester_Name(
      String courseName, String academicYear, String semesterName);

  String findNameBySubjectCode(String subjectCode);
  Optional<Subject> findFirstBySubjectCode(String subjectCode);

}
