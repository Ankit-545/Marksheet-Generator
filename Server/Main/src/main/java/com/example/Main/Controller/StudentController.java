
package com.example.Main.Controller;

import com.example.Main.Model.Course;
import com.example.Main.Model.Semester;
import com.example.Main.Model.Student;
import com.example.Main.Model.StudentMarks;
import com.example.Main.Model.Subject;
import com.example.Main.Model.Syllabus;
import com.example.Main.Services.CourseService;
import com.example.Main.Services.StudentMarksService;
import com.example.Main.Services.StudentService;
import com.example.Main.Services.SubjectService;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;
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
@RequestMapping("/api/student")
public class StudentController {

    @Autowired
    private final CourseService courseService;

    @Autowired
    private final StudentService studentService;

    @Autowired
    private final SubjectService subjectService;
    
    @Autowired
    private final StudentMarksService studentMarksService;

    public StudentController(CourseService courseService, StudentService studentService,
            SubjectService subjectService,StudentMarksService studentMarksService) {
        this.courseService = courseService;
        this.studentService = studentService;
        this.subjectService = subjectService;
        this.studentMarksService = studentMarksService;
    }

    // Endpoint to create a new Student
    @PostMapping("/save/{courseName}/{academicYear}")
    public ResponseEntity<?> addStudentToCourse(
            @PathVariable String courseName,
            @PathVariable String academicYear,
            @RequestBody List<Student> students) {

        // Check if the course exists
        Course existingCourse = courseService.getCourseByNameAndAcademicYear(courseName, academicYear);

        if (existingCourse == null) {
            return ResponseEntity.badRequest()
                    .body("A course with the specified name and academic year does not exist.");
        }
        // for (Syllabus syllabus : existingCourse.getSyllabus()) {
        // for (Semester semester : syllabus.getSemesters()) {
        // for (Student stud : students) {
        // if (semester.getName().equals(stud.getSem())) {
        // return ResponseEntity.badRequest()
        // .body("Semester already have students");
        // }
        // }
        // }
        // break;
        // }

        Student existingStudent;
        for (Student student : students) {
            existingStudent = studentService.findByPnrAndSem(student.getPnr(), student.getSem());
            if (existingStudent != null) {
                return ResponseEntity.badRequest()
                        .body("Student with PNR " + student.getPnr() + " already exists for semester " + student.getSem());
            }
            student.setCourse(existingCourse);
        }

        studentService.saveStudent(students);

        return ResponseEntity.ok("Student Saved Sucessfully" + students);
    }

    @PostMapping("/delete/{courseName}/{academicYear}/{sem}/{pnr}")
    public ResponseEntity<?> DeleteStudentToCourse(
            @PathVariable String courseName,
            @PathVariable String academicYear,
            @PathVariable String sem,
            @PathVariable String pnr
            
            ) {

       
        Course existingCourse = courseService.getCourseByNameAndAcademicYear(courseName, academicYear);

        if (existingCourse == null) {
            return ResponseEntity.badRequest()
                    .body("A course with the specified name and academic year does not exist.");
        }
    
      
          Student existingStudent = studentService.findByPnrAndSem(pnr, sem);
            if (existingStudent != null) {
               studentService.deleteByPnrAndSemAndAcademicYear(existingStudent);
               return ResponseEntity.ok().body("Student Deleted Successfully");
                        
            }
            
            return ResponseEntity.badRequest().body("Student Not Found");
    }

        @PostMapping("/delete/{courseName}/{academicYear}")
    public ResponseEntity<?> DeleteStudents(
            @PathVariable String courseName,
            @PathVariable String academicYear,
            @RequestBody List<Student> students
            ) {

       
        Course existingCourse = courseService.getCourseByNameAndAcademicYear(courseName, academicYear);

        if (existingCourse == null) {
            return ResponseEntity.badRequest()
                    .body("A course with the specified name and academic year does not exist.");
        }
    
      
            Student existingStudent;
        for (Student student : students) {
            existingStudent = studentService.findByPnrAndSem(student.getPnr(), student.getSem());
            if (existingStudent != null) {
               studentService.deleteByPnrAndSemAndAcademicYear(existingStudent);
               return ResponseEntity.ok().body("Student Deleted Successfully");
                        
            }
        } 
            return ResponseEntity.badRequest().body("Student Not Found");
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
        for (Student s : students) {
            s.setCourse(existingCourse);
        }

        return ResponseEntity.ok(students);
    }

    @PostMapping("/save/{courseName}/{academicYear}/{sem}/{subjectCode}/{type}")
    public ResponseEntity<?> saveMarks(@RequestBody List<Student> studentmarks,
            @PathVariable String courseName,
            @PathVariable String academicYear,
            @PathVariable String sem,
            @PathVariable String subjectCode,
            @PathVariable String type ) {

        Course existingCourse = courseService.getCourseByNameAndAcademicYear(courseName, academicYear);
        if (existingCourse == null) {
            return ResponseEntity.badRequest().body("A course with the given name and academic year does not exist.");
        }

        List<Student> student = studentService.getAllStudentsOf(existingCourse);
        List<Student> students = student.stream()
                .filter(stud -> stud.getSem().equalsIgnoreCase(sem))
                .collect(Collectors.toList());

        // for (Student s : students) {
        //     for (StudentMarks sm : s.getMarks()) {
        //         if (sm.getSubjectCode().equals(subjectCode)) {
        //             return ResponseEntity.badRequest().body("Subject Marks Already exists.");
        //         }
                
        //     }
        //     break;
        // }
         System.out.println("Subject Marks is not exists");


        Student st;
                  
        
        
    
    LocalDateTime startDate = LocalDateTime.now();
    LocalDateTime endDate = LocalDateTime.now().minusDays(1);
    List<Subject> sub  = new ArrayList<>();
   for ( Syllabus s: existingCourse.getSyllabus()){
       for (Semester ss : s.getSemesters()){
           System.out.println("ss.getName() : "+ss.getName());
           if (ss.getName().equals(sem)){
              sub.addAll(ss.getSubjects());
             startDate = ss.getStartDate();
             endDate = ss.getEndDate();
              System.out.println("sub : "+sub);
               break;
           }
       }
      
   }
   
      //  List<Student> students ;
        List<Student> lsm = new ArrayList<>();
       LocalDateTime now = LocalDateTime.now();
    if ((now.isEqual(startDate) || now.isAfter(startDate)) && 
    (now.isEqual(endDate) || now.isBefore(endDate))) {
    // Perform the operation
       boolean subjectCodeFound = false;
        for (Student s : students) {
            for (Student ss : studentmarks) {
                if (s.getPnr().equals(ss.getPnr())) {
                    System.out.println("PNR Matched");
                    st = studentService.findByPnrAndSem(s.getPnr(), s.getSem());

                    // Update marks for the student
                
                    for (StudentMarks sm : ss.getMarks()) {
                        for (StudentMarks esm : s.getMarks()){
                    System.out.println("ESM : "+esm);
                        //
                           if (esm.getSubjectCode().equals(subjectCode)) {
                               System.out.println("SUBJECT CODE FOUND");
                               subjectCodeFound = true;
                        switch (type) {
                            case "theory" -> {
                                esm.setTheory(sm.getTheory());
                                studentService.saveStudent(esm);
                            }
                            case "internal" -> {
                                esm.setInternal(sm.getInternal());
                                studentService.saveStudent(esm);
                            }
                            case "practical" -> {
                                esm.setPractical(sm.getPractical());
                                studentService.saveStudent(esm);
                            }
                            default -> {
                            }
                        }
                             break;  
                }
                           } 
                        }
                       
                           if(!subjectCodeFound){
                               System.out.println("Subject code Not found");
                           for (StudentMarks sm : ss.getMarks()) {
                               System.out.print("CREATING NEW STUDENTMARKS");
                        StudentMarks newMarks = new StudentMarks();
                        newMarks.setSubject(subjectService.getNameBySubjectCode(subjectCode));
                        System.out.println("Subject Name with " + subjectCode + " : "
                                + subjectService.getNameBySubjectCode(subjectCode));
                        newMarks.setTheory(sm.getTheory());
                        newMarks.setInternal(sm.getInternal());
                        newMarks.setPractical(sm.getPractical());
                        newMarks.setSubjectCode(subjectCode);
                        newMarks.setCredit(sm.getCredit());
                        newMarks.setStudent(st);
                        st.getMarks().add(newMarks); // Add marks to the student
                        
                           }
                    }


                 
                    st.setCourse(existingCourse); // Set course for the student
                    lsm.add(st); // Add the student with updated marks to the list

                    break;
                }
                  

            }

        }
    }
    else{
        return ResponseEntity.badRequest().body("Marks can be added only between " + startDate + " and " + endDate);
    }

        System.out.println("Student Data : " + lsm);
        studentService.saveStudent(lsm);

        return ResponseEntity.ok(lsm);
    }
    
    @DeleteMapping("/delete/marks/{courseName}/{academicYear}/{sem}/{subjectCode}")
    public ResponseEntity<?> deleteMarks(
            @PathVariable String courseName,
            @PathVariable String academicYear,
            @PathVariable String sem,
            @PathVariable String subjectCode) {

        Course existingCourse = courseService.getCourseByNameAndAcademicYear(courseName, academicYear);
        if (existingCourse == null) {
            return ResponseEntity.badRequest().body("A course with the given name and academic year does not exist.");
        }

        List<Student> student = studentService.getAllStudentsOf(existingCourse);
        List<Student> students = student.stream()
                .filter(stud -> stud.getSem().equalsIgnoreCase(sem))
                .collect(Collectors.toList());

        for (Student s : students) {
            for (StudentMarks sm : s.getMarks()) {
                if (sm.getSubjectCode().equals(subjectCode)) {
                    System.out.println("delete SM:" + sm);
                    studentMarksService.delete(sm);
                }
                
            }
            
        }
        return ResponseEntity.ok().body("Subject Marks Deleted Successfully");
    }


    @DeleteMapping("/Delete/{courseName}/{academicYear}/{sem}")
    public ResponseEntity<?> DeleteSem(
            @PathVariable String courseName,
            @PathVariable String academicYear,
            @PathVariable String sem
 ) {

        Course existingCourse = courseService.getCourseByNameAndAcademicYear(courseName, academicYear);
        if (existingCourse == null) {
            return ResponseEntity.badRequest().body("A course with the given name and academic year does not exist.");
        }

        List<Student> student = studentService.getAllStudentsOf(existingCourse);
        List<Student> students = student.stream()
                .filter(stud -> stud.getSem().equalsIgnoreCase(sem))
                .collect(Collectors.toList());
               if (!students.isEmpty()) {
                for (Student s : students) {
                    studentService.deleteByPnrAndSemAndAcademicYear(s);
                }
               }
               else{
                   return ResponseEntity.badRequest().body("No Students Found");
               }

               
        return ResponseEntity.ok().body("Students Deleted Successfully");

                
    }

}


