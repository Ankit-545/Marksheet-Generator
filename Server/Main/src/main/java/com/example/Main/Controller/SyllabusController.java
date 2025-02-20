
package com.example.Main.Controller;

import com.example.Main.Model.Course;
import com.example.Main.Model.Semester;
import com.example.Main.Model.Subject;
import com.example.Main.Model.Syllabus;
import com.example.Main.Services.CourseService;
import com.example.Main.Services.SemesterService;
import com.example.Main.Services.SubjectService;
import com.example.Main.Services.SyllabusService;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;


@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/{courseName}/{academicYear}/syllabus")
public class SyllabusController {
    
    
    private final SyllabusService syllabusService ;
    private final CourseService courseService ;
    private final SubjectService subjectService ;
    private final SemesterService semesterService ;

    @Autowired
    public SyllabusController(SyllabusService syllabusService, CourseService courseService, SubjectService subjectService , SemesterService semesterService) {
        this.syllabusService = syllabusService;
        this.courseService = courseService;
        this.subjectService = subjectService;
        this.semesterService = semesterService;
    }
    

   
    
    
    // create syllabus
@PostMapping
public ResponseEntity<?> addSyllabusToCourse(
        @PathVariable String courseName,
        @PathVariable String academicYear,
        @RequestBody Syllabus syllabus) {

    // Check if the course exists
    Course existingCourse = courseService.getCourseByNameAndAcademicYear(courseName, academicYear);

    if (existingCourse == null) {
        return ResponseEntity.badRequest().body("A course with the specified name and academic year does not exist.");
    }

    // Check if any semester within the course already has the same semester name as in the request
    for (Semester newSemester : syllabus.getSemesters()) {
        boolean semesterExists = existingCourse.getSyllabus().stream()
            .flatMap(existingSyllabus -> existingSyllabus.getSemesters().stream())
            .anyMatch(existingSemester -> existingSemester.getName() != null && existingSemester.getName().equalsIgnoreCase(newSemester.getName()));

        if (semesterExists) {
            return ResponseEntity.badRequest().body("A semester with the same name already exists for this course and academic year.");
        }
    }

    // Link the syllabus to the course
    syllabus.setCourse(existingCourse);

    // Manually set relationships between Syllabus, Semesters, and Subjects
    syllabus.getSemesters().forEach(semester -> {
        semester.setSyllabus(syllabus);  // Link Semester to Syllabus

        // Link Subjects to Semester
        semester.getSubjects().forEach(subject -> {
            subject.setSemester(semester);

            // Link SubjectMarks to Subject
            subject.getSubjectMarks().forEach(mark -> mark.setSubject(subject));
        });
    });

    // Save the syllabus with all its nested entities
    syllabusService.saveSyllabus(syllabus);

    return ResponseEntity.ok(syllabus);
}



    
    
      
      @GetMapping
    public ResponseEntity<?> getSyllabusByCourse(
            @PathVariable String courseName,
            @PathVariable String academicYear) {

        Course existingCourse = courseService.getCourseByNameAndAcademicYear(courseName, academicYear);
        if (existingCourse == null) {
            return ResponseEntity.badRequest().body("A course with the given name and academic year does not exist.");
        }

        List<Syllabus> syllabuses = syllabusService.getSyllabusByCourseAndAcademicYear(courseName, academicYear);
        return ResponseEntity.ok(syllabuses);
    }
        
    
    
        @GetMapping("/{sem}")
        public ResponseEntity<?> getSyllabus( @PathVariable String courseName,
            @PathVariable String academicYear, @PathVariable String sem ){
                List<Subject> subjects = subjectService.getSubjectsByCourseAndAcademicYearAndSemester(courseName, academicYear, sem);
        if (subjects.isEmpty()) {
            return ResponseEntity.badRequest().body("No subjects found for the specified course, academic year, and semester.");
        }
        return ResponseEntity.ok(subjects);
            }
        
        
        @DeleteMapping("/{delete}/{sem}")
      public ResponseEntity<?> delete(
        @PathVariable String courseName,
        @PathVariable String academicYear,
        @PathVariable String sem) {
        
           Course existingCourse = courseService.getCourseByNameAndAcademicYear(courseName, academicYear);
    if (existingCourse == null) {
        return ResponseEntity.badRequest().body("Course with the specified name and academic year does not exist.");
    }
    
     for (Syllabus s : existingCourse.getSyllabus()){
         for (Semester semester : s.getSemesters()){
             if(semester.getName().equals(sem)){
                 semesterService.deleteSemester(semester);
                 return ResponseEntity.ok().body("Syllabus deleted Successfully");
             }
         }
     }
     return ResponseEntity.badRequest().body("No Syllabus Found");
          
      }
        @DeleteMapping("/{sem}")
public ResponseEntity<?> deleteSemesterByCourseAndYear(
        @PathVariable String courseName,
        @PathVariable String academicYear,
        @PathVariable String sem) {

    // Retrieve the course by name and academic year
    Course existingCourse = courseService.getCourseByNameAndAcademicYear(courseName, academicYear);
    if (existingCourse == null) {
        return ResponseEntity.badRequest().body("Course with the specified name and academic year does not exist.");
    }

    // Search for the semester within the course syllabi
    boolean semesterDeleted = false;
    for (Syllabus syllabus : existingCourse.getSyllabus()) {
        Optional<Semester> semesterToDelete = syllabus.getSemesters().stream()
                .filter(semester -> semester.getName()!= null && semester.getName().equalsIgnoreCase(sem))
                .findFirst();

        if (semesterToDelete.isPresent()) {
            Semester semester = semesterToDelete.get();
            syllabus.getSemesters().remove(semester);  // Remove the semester from the syllabus
             semesterService.deleteSemester(semester);  // Delete from database
            syllabusService.saveSyllabus(syllabus);  // Update the syllabus to save changes
            
            semesterDeleted = true;
            break;
        }
    }

    if (semesterDeleted) {
        return ResponseEntity.ok("Semester deleted successfully.");
    } else {
        return ResponseEntity.badRequest().body("Semester with the specified name does not exist in this course and academic year.");
    }
}


 @GetMapping("/{sem}/SubjectName")
        public ResponseEntity<?> getSubject( @PathVariable String courseName,
            @PathVariable String academicYear, @PathVariable String sem ){
                List<Subject> subjects = subjectService.getSubjectsByCourseAndAcademicYearAndSemester(courseName, academicYear, sem);
                List<String> subjectNames = new ArrayList<>();
                for (Subject subject : subjects) {
            subjectNames.add(subject.getName());  // Add subject name to the list
        }
        if (subjectNames.isEmpty()) {
            return ResponseEntity.badRequest().body("No subjects found for the specified course, academic year, and semester.");
        }
        return ResponseEntity.ok(subjectNames);
            }


}