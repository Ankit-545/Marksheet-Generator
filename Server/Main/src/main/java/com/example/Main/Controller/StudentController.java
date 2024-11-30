
package com.example.Main.Controller;

import com.example.Main.Model.Course;
import com.example.Main.Model.Student;
import com.example.Main.Model.StudentMarks;
import com.example.Main.Services.CourseService;
import com.example.Main.Services.StudentService;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/student")
public class StudentController {
    
      @Autowired
    private final CourseService courseService;
      
      @Autowired
      private final StudentService studentService;

    public StudentController(CourseService courseService, StudentService studentService) {
        this.courseService = courseService;
        this.studentService = studentService;
    }
      
     

    
      // Endpoint to create a new course
 @PostMapping("/save/{courseName}/{academicYear}")
public ResponseEntity<?> addStudentToCourse(
        @PathVariable String courseName,
        @PathVariable String academicYear,
        @RequestBody List<Student> students) {

    // Check if the course exists
    Course existingCourse = courseService.getCourseByNameAndAcademicYear(courseName, academicYear);

    if (existingCourse == null) {
        return ResponseEntity.badRequest().body("A course with the specified name and academic year does not exist.");
    }
    for(Student student : students){
     student.setCourse(existingCourse);
    }
    studentService.saveStudent(students);
    
     return ResponseEntity.ok("Student Saved Sucessfully"+ students);
    }
    


@GetMapping("/get/{courseName}/{academicYear}/{sem}")
    public ResponseEntity<?> getSyllabusByCourse(
            @PathVariable String courseName,
            @PathVariable String academicYear,
            @PathVariable String sem) {

        Course existingCourse = courseService.getCourseByNameAndAcademicYear(courseName, academicYear);
        if (existingCourse == null) {
            return ResponseEntity.badRequest().body("A course with the given name and academic year does not exist.");
        }

        List<Student> student = studentService.getAllStudentsOf(existingCourse);
         List<Student> students = student.stream()
                                    .filter(stud -> stud.getSem().equalsIgnoreCase(sem))
                                      .collect(Collectors.toList());
         for(Student s : students){
             s.setCourse(existingCourse);
         }
         
         
        return ResponseEntity.ok(students);
    }
 

      
     @PostMapping("/save/{courseName}/{academicYear}/{sem}/{subjectCode}")
    public ResponseEntity<?> saveMarks(@RequestBody List<Student> studentmarks,
            @PathVariable String courseName,
            @PathVariable String academicYear,
            @PathVariable String sem,
            @PathVariable String subjectCode) {

        Course existingCourse = courseService.getCourseByNameAndAcademicYear(courseName, academicYear);
        if (existingCourse == null) {
            return ResponseEntity.badRequest().body("A course with the given name and academic year does not exist.");
        }
        
       

        List<Student> student = studentService.getAllStudentsOf(existingCourse);
         List<Student> students =  student.stream()
                                    .filter(stud -> stud.getSem().equalsIgnoreCase(sem) )
                                    .collect(Collectors.toList());

       for(Student s : students){
          for( StudentMarks sm : s.getMarks()){
             if(sm.getSubjectCode().equals(subjectCode)){
                 return ResponseEntity.badRequest().body("Subject Marks Already exists."); 
             }
             
          }
          break;
       }
       
       Student st;
      
       List<Student> lsm = new ArrayList<>();
       for(Student s : students){
         for(Student ss : studentmarks){
             if(s.getPnr().equals(ss.getPnr())){
                st=  studentService.findByPnr(s.getPnr());  

                // Update marks for the student
                for (StudentMarks sm : ss.getMarks()) {
                   
                        StudentMarks newMarks = new StudentMarks();
                        newMarks.setSubject(sm.getSubject());
                        newMarks.setTheory(sm.getTheory());
                        newMarks.setInternal(sm.getInternal());
                        newMarks.setPractical(sm.getPractical());
                        newMarks.setSubjectCode(subjectCode);
                        newMarks.setStudent(st);
                        st.getMarks().add(newMarks); // Add marks to the student
                      
                }
                
                st.setCourse(existingCourse); // Set course for the student
                lsm.add(st); // Add the student with updated marks to the list

                 break;
             }
                 
                 }

       }
       
        System.out.println("Student Data : "+lsm);
       studentService.saveStudent(lsm);
         
        return ResponseEntity.ok(lsm);
    }
    
}
