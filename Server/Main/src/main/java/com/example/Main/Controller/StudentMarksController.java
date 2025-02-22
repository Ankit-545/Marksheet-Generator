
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
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.stream.Collectors;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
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
    
    
    @PostMapping("/{courseName}/{academicYear}/{sem}/{start}/{end}")
public ResponseEntity<?> setSemesterDates(
        @PathVariable String courseName,
        @PathVariable String academicYear,
        @PathVariable String sem,
        @PathVariable @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime start,
        @PathVariable @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime end) {
    
    // Check if the course exists
    Course existingCourse = courseService.getCourseByNameAndAcademicYear(courseName, academicYear);
    if (existingCourse == null) {
        return ResponseEntity.badRequest().body("A course with the specified name and academic year does not exist.");
    }
    
    // Iterate through syllabus to find the matching semester
    for (Syllabus s : existingCourse.getSyllabus()) {
        for (Semester ss : s.getSemesters()) {
            if (ss.getName().equals(sem)) {
                ss.setStartDate(start);
                ss.setEndDate(end);
                semesterService.saveSemester(ss); // Assuming there's a service to persist the update
                return ResponseEntity.ok("Semester dates updated successfully.");
            }
        }
    }
    
    return ResponseEntity.badRequest().body("Semester not found.");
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
   
        List<Student> students ;
       LocalDateTime now = LocalDateTime.now();
    if ((now.isEqual(startDate) || now.isAfter(startDate)) && 
    (now.isEqual(endDate) || now.isBefore(endDate))) {
    // Perform the operation

        List<Student> student = studentService.getAllStudentsOf(existingCourse);
         students =  student.stream()
                                    .filter(stud -> stud.getSem().equals(sem) )
                                    .collect(Collectors.toList());
         
       List<SubjectMarks> subjectMarks = new ArrayList<>();
     
     
       System.out.println("variable students : "+ students);
        
       
      
       for(Student s : students){
         s.setGrandTotal("0");
           s.setGrandObtained("0");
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
                      if(sm.getMin_practical().equals("0")){
                     String grade = "";
                     String result = "pass";
                    if(Integer.parseInt(calculate.extractNumber(sm.getInternal())) < Integer.parseInt(sm.getMin_internal())){
                           sm.setInternal(calculate.extractNumber(sm.getInternal())+"F");
                            result = "fail";
                        }
                    if (Integer.parseInt(calculate.extractNumber(sm.getTheory())) < Integer.parseInt(sm.getMin_theory())) {
                            if (Integer.parseInt(calculate.extractNumber(sm.getTheory())) < (Integer.parseInt(sm.getMin_theory()) - 3)) {
                                sm.setTheory(calculate.extractNumber(sm.getTheory())+"F");
                                result = "fail";
                            } else {
                               sm.setTheory(sm.getMin_theory());
                            }
                        }
                       int maxTotal = Integer.parseInt(sm.getMax_internal()) + Integer.parseInt(sm.getMax_theory());
                       sm.setMax_total(calculate.extractNumber(String.valueOf(maxTotal)));
                       
                       int minTotal = Integer.parseInt(sm.getMin_internal()) + Integer.parseInt(sm.getMin_theory());
                       sm.setMin_total(calculate.extractNumber(String.valueOf(minTotal)));
                       //int minTotal = Integer.parseInt(sm.getMin_internal()) + Integer.parseInt(sm.getMin_theory());
                        Float Total = Float.parseFloat(calculate.extractNumber(sm.getInternal())) + Float.parseFloat(calculate.extractNumber(sm.getTheory()));
                        sm.setTotal(calculate.extractNumber(String.valueOf(Total)));
                        if (result.equals("pass")) {
                
                            grade = calculate.assignGrade(maxTotal, Total); 
                
                        } else {
                            grade = "F";
                        }
                      sm.setGrade(grade);
                      String gp = calculate.assignGradePoint(grade);
                      sm.setGradePoints(gp);
                      String cg = String.valueOf(Integer.parseInt(gp) * Integer.parseInt(sm.getCredit()));
                      sm.setCg(cg);
                            s.setGrandTotal(String.valueOf(Integer.parseInt(s.getGrandTotal())+Integer.parseInt(sm.getMax_total())));
                      s.setGrandObtained(String.valueOf(Integer.parseInt(s.getGrandObtained())+Integer.parseInt(calculate.extractNumber(sm.getTotal()))));
                      
                      }
                      else{
                        String result = "pass";
                      String grade =  ""; // calculate.grade(sm.getMax_practical(),sm.getMin_practical(),sm.getPractical());
                      if (Integer.parseInt(calculate.extractNumber(sm.getPractical())) < Integer.parseInt(sm.getMin_practical())) {
                        sm.setPractical(calculate.extractNumber(sm.getPractical())+"F");
                        result = "fail";
                    }
                      sm.setMin_total(sm.getMin_practical());
                      sm.setMax_total(sm.getMax_practical());
                       sm.setTotal(sm.getPractical());
                   
                    if (result.equals("pass")) {
            
                        grade = calculate.assignGrade(Integer.parseInt(sm.getMax_practical()), Float.parseFloat(sm.getPractical()));
            
                    } else {
                        grade = "F";
                    }
                    sm.setGrade(grade);
                    String gp = calculate.assignGradePoint(grade);
                    sm.setGradePoints(gp);
                    String cg = String.valueOf(Integer.parseInt(gp) * Integer.parseInt(sm.getCredit()));
                    sm.setCg(cg);
                         s.setGrandTotal(String.valueOf(Integer.parseInt(s.getGrandTotal())+Integer.parseInt(sm.getMax_total())));
                    s.setGrandObtained(String.valueOf(Integer.parseInt(s.getGrandObtained())+Integer.parseInt(calculate.extractNumber(sm.getTotal()))));
                    
            
                      
                   
                                               
                      }
                      
                      System.out.println(sm.getSubject()+" : "+sm.getStudent());
                      System.out.println("SM : "+ sm);
                  
                        
                        studentMarksService.save(sm);
                  }
                        
                  }
                      
                      
              }
           
           List<StudentMarks> listOfMarks = s.getMarks();
           System.out.println("ListOFMarks : "+listOfMarks);
         AtomicInteger count = new AtomicInteger(0);
        AtomicInteger numbers = new AtomicInteger(0);

           // Level 2
           List<StudentMarks> UpdatedlistofMarks = listOfMarks.stream().map( obj ->  
           {
           if(Integer.parseInt(calculate.extractNumber(obj.getTheory())) < Integer.parseInt(obj.getMin_theory())){
            count.incrementAndGet();
           
           if(count.get() <= 2){
           
               numbers.addAndGet(Integer.parseInt(obj.getMin_theory()) - Integer.parseInt(calculate.extractNumber(obj.getTheory())));
           }
           if(numbers.get() <= 7){
            if(Integer.parseInt(calculate.extractNumber(obj.getTheory())) < Integer.parseInt(obj.getMin_theory())){
                String newTheory = (Integer.parseInt(calculate.extractNumber(obj.getTheory()))+"*" +(Integer.parseInt(obj.getMin_theory()) - Integer.parseInt(calculate.extractNumber(obj.getTheory()))));
               obj.setTheory(newTheory);
              // String grade = calculate.grade(obj.getMax_internal(),obj.getMin_internal(),obj.getInternal(),obj.getMax_theory(),obj.getMin_theory(),obj.getTheory());
              String grade = "";
              String result = "pass";
           
              
                  if(calculate.extract(obj.getInternal()) < Integer.parseInt(obj.getMin_internal())){
                       result = "fail";
                  }
//               
              int maxTotal = Integer.parseInt(obj.getMax_internal()) + Integer.parseInt(obj.getMax_theory());
                       obj.setMax_total(calculate.extractNumber(String.valueOf(maxTotal)));
                       
                       int minTotal = Integer.parseInt(obj.getMin_internal()) + Integer.parseInt(obj.getMin_theory());
                       obj.setMin_total(calculate.extractNumber(String.valueOf(minTotal)));
                     
                             Float Total = Float.parseFloat(calculate.extractNumber(obj.getInternal())) + Float.parseFloat(String.valueOf(calculate.extractAndSumNumbers(obj.getTheory())));
                              obj.setTotal(calculate.extractNumber(String.valueOf(Total)));
                  if (result.equals("pass")) {
         
                      grade = calculate.assignGrade(maxTotal, Total); 
          
                  } else {
                      grade = "F";
                  }
                
              obj.setGrade(grade);
               String gp = calculate.assignGradePoint(grade);
               obj.setGradePoints(gp);
               String cg = String.valueOf(Integer.parseInt(gp) * Integer.parseInt(obj.getCredit()));
               obj.setCg(cg);
                }
           }

         }
           //for internal marks 
           if(Integer.parseInt(calculate.extractNumber(obj.getInternal())) < Integer.parseInt(obj.getMin_internal())){
            count.incrementAndGet();
           
           if(count.get() <= 2){
               numbers.addAndGet(Integer.parseInt(obj.getMin_internal()) - Integer.parseInt(calculate.extractNumber(obj.getInternal())));
              }
           
           if(numbers.get() <= 7){
            if(Integer.parseInt(calculate.extractNumber(obj.getTheory())) < Integer.parseInt(obj.getMin_theory())){
                String newInternal = (Integer.parseInt(calculate.extractNumber(obj.getInternal()))+"*" +(Integer.parseInt(obj.getMin_internal()) - Integer.parseInt(calculate.extractNumber(obj.getInternal()))));
               obj.setInternal(newInternal);
              // String grade = calculate.grade(obj.getMax_internal(),obj.getMin_internal(),obj.getInternal(),obj.getMax_theory(),obj.getMin_theory(),obj.getTheory());
              String grade = "";
              String result = "pass";
             
                  if(calculate.extract(obj.getTheory()) < Integer.parseInt(obj.getMin_theory())){
                       result = "fail";
                  }
            
              int maxTotal = Integer.parseInt(obj.getMax_internal()) + Integer.parseInt(obj.getMax_theory());
                       obj.setMax_total(calculate.extractNumber(String.valueOf(maxTotal)));
                       
                       int minTotal = Integer.parseInt(obj.getMin_internal()) + Integer.parseInt(obj.getMin_theory());
                       obj.setMin_total(calculate.extractNumber(String.valueOf(minTotal)));
                      
                         Float Total = Float.parseFloat(calculate.extractNumber(obj.getTheory())) + Float.parseFloat(String.valueOf(calculate.extractAndSumNumbers(obj.getPractical())));
                        
                        obj.setTotal(calculate.extractNumber(String.valueOf(Total)));
                  if (result.equals("pass")) {
         
                      grade = calculate.assignGrade(maxTotal, Total); 
          
                  } else {
                      grade = "F";
                  }
                
              obj.setGrade(grade);
               String gp = calculate.assignGradePoint(grade);
               obj.setGradePoints(gp);
               String cg = String.valueOf(Integer.parseInt(gp) * Integer.parseInt(obj.getCredit()));
               obj.setCg(cg);
                }
           }
           }
           // for practical subject
//           if(Integer.parseInt(calculate.extractNumber(obj.getPractical())) < Integer.parseInt(obj.getMin_practical())){
//            count.incrementAndGet();
//           
//           if(count.get() <= 2){
//               numbers.addAndGet(Integer.parseInt(obj.getMin_practical()) - Integer.parseInt(calculate.extractNumber(obj.getPractical())));
//              }
//           
//           if(numbers.get() <= 7){
//            
//                String newPrac = (Integer.parseInt(calculate.extractNumber(obj.getPractical()))+"*" +(Integer.parseInt(obj.getMin_practical()) - Integer.parseInt(calculate.extractNumber(obj.getPractical()))));
//               obj.setPractical(newPrac);
//          
//           
//              int maxTotal = Integer.parseInt(obj.getMax_practical()) ;
//         
//                       int minTotal = Integer.parseInt(obj.getMin_practical());
//                  
//                      
//                        Float Total = Float.parseFloat(String.valueOf(calculate.extractAndSumNumbers(obj.getPractical())));
//                        obj.setTotal(calculate.extractNumber(obj.getPractical()));
//              
//                    String  grade = calculate.assignGrade(maxTotal, Total); 
//          
//               
//                
//              obj.setGrade(grade);
//               String gp = calculate.assignGradePoint(grade);
//               obj.setGradePoints(gp);
//               String cg = String.valueOf(Integer.parseInt(gp) * Integer.parseInt(obj.getCredit()));
//               obj.setCg(cg);
//                
//           }
//           }


           return obj;
           
        }
           
           ).toList();


           AtomicInteger countO = new AtomicInteger(1);
           AtomicInteger countA = new AtomicInteger(1);
//           List<String> listofGrade = UpdatedlistofMarks.stream().map(obj -> obj.getGrade()).toList();
//           UpdatedlistofMarks.stream().map(obj -> {
//                if(obj.getGrade().equals("O")){
//                    countO.incrementAndGet();
//                }
//                return obj;
//            }).toList();
//            UpdatedlistofMarks.stream().map(obj -> {
//                if(obj.getGrade().equals("A+")){
//                    countA.incrementAndGet();
//                }
//                
//                return obj;
//            }).toList();
            List<StudentMarks> listofUpdatedMarks =UpdatedlistofMarks.stream().map(obj -> {
            
                int grace = (int) (0.10 * Integer.parseInt(obj.getMax_total()));
                int difference = 0;
                
                if(difference < grace){
                 if ((countO.get()) <= 2){
                    if( obj.getGrade() != "O" && obj.getGrade() == "A+"){
                      if(obj.getMin_practical().equals("0")){
                       double value = 0.9 * (Integer.parseInt(obj.getMax_internal()) + Integer.parseInt(obj.getMax_theory()));
           int diff = (int) Math.round((value - Integer.parseInt( calculate.extractNumber(obj.getTotal()))));
                       System.out.println("diff : "+ diff);
                         if(diff <= 3 && diff > 0) {
                        obj.setTotal(calculate.extractNumber(obj.getTotal())+"@"+diff);
                        obj.setGrade("O");
                        obj.setGradePoints("10");
                        obj.setCg(String.valueOf(Integer.parseInt(obj.getCredit())* 10));
                        s.setGrandObtained(String.valueOf(Integer.parseInt(s.getGrandObtained())+ diff));
                        difference += diff ;
                        countO.incrementAndGet();
                      }
                       }
                      else{
                          double value = 0.9 * (Integer.parseInt(obj.getMax_practical()) );
                   int diff = (int) Math.round((value - Integer.parseInt( calculate.extractNumber(obj.getTotal()))));
                       System.out.println("diff : "+ diff);
                      if(diff <= 3  && diff > 0 ) {
                        obj.setTotal(calculate.extractNumber(obj.getTotal())+"@"+diff);
                        obj.setGrade("O");
                        obj.setGradePoints("10");
                        obj.setCg(String.valueOf(Integer.parseInt(obj.getCredit())* 10));
                        s.setGrandObtained(String.valueOf(Integer.parseInt(s.getGrandObtained())+ diff));
                        difference += diff ;
                        countO.incrementAndGet();
                      } 
                      
                      }
                   }
                }

                }
              
                   if(difference < grace){
                       if ((countO.get()) <= 2){
                           if( obj.getGrade() != "A+" && obj.getGrade() == "A"){
                              if(obj.getMin_practical().equals("0")){
                        double value = 0.8 * (Integer.parseInt(obj.getMax_internal()) + Integer.parseInt(obj.getMax_theory()));
                       int diff = (int) Math.round((value - Integer.parseInt( calculate.extractNumber(obj.getTotal()))));
                        System.out.println("diff : "+ diff);
                       if(diff <= 3 && diff > 0 ) {
                         obj.setTotal(calculate.extractNumber(calculate.extractNumber(obj.getTotal()))+"@"+diff);
                         obj.setGrade("A+");
                         obj.setGradePoints("9");
                         obj.setCg(String.valueOf(Integer.parseInt(obj.getCredit())* 9));
                         s.setGrandObtained(String.valueOf(Integer.parseInt(s.getGrandObtained())+ diff));
                         difference += diff ;
                         countO.incrementAndGet();
                       }
                        }
                              else{
                                double value = 0.8 * (Integer.parseInt(obj.getMax_practical()) );
                      int diff = (int) Math.round((value - Integer.parseInt( calculate.extractNumber(obj.getTotal()))));
                        System.out.println("diff : "+ diff);
                       if(diff <= 3  && diff > 0) {
                         obj.setTotal(calculate.extractNumber(calculate.extractNumber(obj.getTotal()))+"@"+diff);
                         obj.setGrade("A+");
                         obj.setGradePoints("9");
                         obj.setCg(String.valueOf(Integer.parseInt(obj.getCredit())* 9));
                         s.setGrandObtained(String.valueOf(Integer.parseInt(s.getGrandObtained())+ diff));
                         difference += diff ;
                         countO.incrementAndGet();
                       }  
                              }
                    }
                       }
 
                 }
                return obj;
            }).toList();

           s.setMarks(listofUpdatedMarks);
            List<Integer> CreditPoint = listofUpdatedMarks.stream().map(cp -> Integer.parseInt(cp.getCredit())).toList();
         System.out.println("Credit : "+CreditPoint); 
         
         String CreditPoints = String.valueOf(CreditPoint.stream().mapToInt(Integer::intValue).sum());
      System.out.println("sum of credit : "+CreditPoints); 
          s.setCreditPoints(CreditPoints);
          
 
           
            List<Integer> CG = listofUpdatedMarks.stream().map(cp -> Integer.parseInt(cp.getCg())).toList();
         System.out.println("Credit : "+CreditPoint); 
         
         String CGs = String.valueOf(CG.stream().mapToInt(Integer::intValue).sum());
      System.out.println("sum of cg : "+CGs); 
          s.setCG(CGs);          
          float spg = (float)(Integer.parseInt(CGs)/Integer.parseInt(CreditPoints));
          String spgi = String.valueOf(spg);
          System.out.println("spgi : "+ spgi);
          s.setSGPI(spgi);
          
          String Result = String.valueOf(calculate.assignGrade(spgi));
          System.out.println("result : "+Result);
          s.setResult(Result);
         
          
       }
    }
    else{
    return ResponseEntity.badRequest().body("Permission Denied");
  
}
    
         
           return ResponseEntity.ok("ok"+ students);
    }
}
  
    

