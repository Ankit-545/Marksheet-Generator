
package com.example.Main.Controller;

import com.example.Main.Calculate;
import com.example.Main.Model.Course;
import com.example.Main.Model.Semester;
import com.example.Main.Model.Student;
import com.example.Main.Model.StudentMarks;
import com.example.Main.Model.Subject;
import com.example.Main.Model.SubjectMarks;
import com.example.Main.Model.Syllabus;
import com.example.Main.Services.CourseService;
import com.example.Main.Services.SemesterService;
import com.example.Main.Services.StudentMarksService;
import com.example.Main.Services.StudentService;
import com.example.Main.Services.SubjectService;
import com.example.Main.Services.SyllabusService;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/student/computeMarks")
public class StudentMarksController {
    
    @Autowired
    private Calculate calculate;
    
    private final SyllabusService syllabusService ;
    private final CourseService courseService ;
    private final SubjectService subjectService ;
    private final SemesterService semesterService ;
    private final StudentService studentService;
    private final StudentMarksService studentMarksService ;

    @Autowired
    public StudentMarksController(SyllabusService syllabusService, CourseService courseService, SubjectService subjectService, SemesterService semesterService, StudentService studentService, StudentMarksService studentMarksService) {
        this.syllabusService = syllabusService;
        this.courseService = courseService;
        this.subjectService = subjectService;
        this.semesterService = semesterService;
        this.studentService = studentService;
        this.studentMarksService = studentMarksService;
    }
    
    @PostMapping("/{courseName}/{academicYear}/{sem}")
    public ResponseEntity<?> compute(@PathVariable String courseName,
            @PathVariable String academicYear,
            @PathVariable String sem){
        
    // Check if the course exists
    Course existingCourse = courseService.getCourseByNameAndAcademicYear(courseName, academicYear);

    if (existingCourse == null) {
        return ResponseEntity.badRequest().body("A course with the specified name and academic year does not exist.");
    }
    List<Subject> sub  = new ArrayList<>();
   for ( Syllabus s: existingCourse.getSyllabus()){
       for (Semester ss : s.getSemesters()){
           System.out.println("ss.getName() : "+ss.getName());
           if (ss.getName().equals(sem)){
              sub.addAll(ss.getSubjects());
              System.out.println("sub : "+sub);
               break;
           }
       }
      
   }
    
        List<Student> student = studentService.getAllStudentsOf(existingCourse);
         List<Student> students =  student.stream()
                                    .filter(stud -> stud.getSem().equals(sem) )
                                    .collect(Collectors.toList());
         
       List<SubjectMarks> subjectMarks = new ArrayList<>();
     
     
       System.out.println("variable students : "+ students);
        
       
       
       for(Student s : students){
           for (StudentMarks sm : s.getMarks()){
              for (Subject subject : sub){
                  if (sm.getSubjectCode().equals(subject.getSubjectCode())){
                      subjectMarks.clear();
                      subjectMarks.addAll(subject.getSubjectMarks());
                      for (SubjectMarks str : subjectMarks){
                         sm.setMin_internal(str.getMin_internal());
                         sm.setMin_practical(str.getMin_practical());
                         sm.setMin_theory(str.getMin_theory());
                         sm.setMax_internal(str.getInternal());
                         sm.setMax_practical(str.getPractical());
                         sm.setMax_theory(str.getTheory()); 
                         sm.setSubjectCode(str.getSubjectCode());
                         sm.setCredit(str.getCredit());
          
                      }
                      if(sm.getMax_practical().equals("0")){
                        System.out.println("Hello Theory");
                      String grade = calculate.grade(sm.getMax_internal(),sm.getMin_internal(),sm.getInternal(),sm.getMax_theory(),sm.getMin_theory(),sm.getTheory());
                      sm.setGrade(grade);
                      String gp = calculate.assignGradePoint(grade);
                      sm.setGradePoints(gp);
                      String cg = String.valueOf(Integer.parseInt(gp) * Integer.parseInt(sm.getCredit()));
                      sm.setCg(cg);
                      
                      }
                      else{
                        System.out.println("Hello Practical");
                      String grade = calculate.grade(sm.getMax_practical(),sm.getMin_practical(),sm.getPractical());
                      sm.setGrade(grade);
                      String gp = calculate.assignGradePoint(grade);
                      sm.setGradePoints(gp);
                      String cg = String.valueOf(Integer.parseInt(gp) * Integer.parseInt(sm.getCredit()));
                      sm.setCg(cg);
                                               
                      }
                      
                      System.out.println(sm.getSubject()+" : "+sm.getStudent());
                      System.out.println("SM : "+ sm);
                      
                        
                        studentMarksService.save(sm);
                        
                  }
                      
                      
              }
           }
           List<StudentMarks> listOfMarks = s.getMarks();
           System.out.println("ListOFMarks : "+listOfMarks);
           
            List<Integer> CreditPoint = listOfMarks.stream().map(cp -> Integer.parseInt(cp.getCredit())).toList();
         System.out.println("Credit : "+CreditPoint); 
         
         String CreditPoints = String.valueOf(CreditPoint.stream().mapToInt(Integer::intValue).sum());
      System.out.println("sum of credit : "+CreditPoints); 
          s.setCreditPoints(CreditPoints);
          
 
           
            List<Integer> CG = listOfMarks.stream().map(cp -> Integer.parseInt(cp.getCg())).toList();
         System.out.println("cg : "+CG); 
         
         String CGs = String.valueOf(CG.stream().mapToInt(Integer::intValue).sum());
      System.out.println("sum of cg : "+CGs); 
          s.setCG(CGs);          
          float spg = (float)(Integer.parseInt(CGs)/Integer.parseInt(CreditPoints));
          String spgi = String.valueOf(spg);
          System.out.println("spgi : "+ spgi);
          s.setSGPI(spgi);
          
          String result = String.valueOf(calculate.assignGrade(spgi));
          System.out.println("result : "+result);
          s.setResult(result);
         
          
       }
         
           return ResponseEntity.ok("ok"+ students);
    }
    
  
    
}
