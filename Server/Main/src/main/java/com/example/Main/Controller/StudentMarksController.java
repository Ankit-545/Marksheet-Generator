
package com.example.Main.Controller;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Base64;
import java.util.List;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.Main.Calculate;
import com.example.Main.Model.Course;
import com.example.Main.Model.Marksheet;
import com.example.Main.Model.Semester;
import com.example.Main.Model.Student;
import com.example.Main.Model.StudentMarks;
import com.example.Main.Model.Subject;
import com.example.Main.Model.SubjectMarks;
import com.example.Main.Model.Syllabus;
import com.example.Main.PdfGeneratorService;
import com.example.Main.Services.CourseService;
import com.example.Main.Services.SemesterService;
import com.example.Main.Services.StudentMarksService;
import com.example.Main.Services.StudentService;
import com.example.Main.Services.SubjectService;
import com.example.Main.Services.SyllabusService;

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
    private PdfGeneratorService pdfGeneratorService;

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

// =================================================================================================================================================

    @Transactional
    @PostMapping("/{courseName}/{academicYear}/{sem}")
    public ResponseEntity<?> compute(@PathVariable String courseName,
            @PathVariable String academicYear,
            @PathVariable String sem,
            @RequestBody Marksheet marksheet) throws IOException{
        
        
  
        
       byte[] collegeLogo = decodeBase64Image(marksheet.getCollegeLogo());
        byte[] universityLogo = decodeBase64Image(marksheet.getUniversityLogo());
        byte[] checkedBy = decodeBase64Image(marksheet.getCheckedBy());
        byte[] collegeSeal =decodeBase64Image(marksheet.getSealUniversity());
        byte[] principal = decodeBase64Image(marksheet.getPrincipal());
        byte[] BOEE =decodeBase64Image(marksheet.getDirectorBOEE());
        
        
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
            
            //  System.out.println("sub : "+sub);
               break;
           }
       }
      
   }
   
        List<Student> students ;
     
  
    

        List<Student> student = studentService.getAllStudentsOf(existingCourse);
         students =  student.stream()
                                    .filter(stud -> stud.isActive())
                                    .collect(Collectors.toList());
       System.out.println("variable students : "+ students);
        
       List<SubjectMarks> subjectMarks = new ArrayList<>();
       for(Student s : students){
           s.getGrandTotal().put(sem, "0");
           s.getGrandObtained().put(sem,"0");
           for (StudentMarks sm : s.getMarks()){
               if(sm.getSemester().equals(sem)){
              for (Subject subject : sub){
                if (sm.getSubjectCode().equals(subject.getSubjectCode())&& sm.getSemester().equals(sem)){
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
                         sm.setSemester(sem);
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
                            }
                        else {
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
                        } 
                       else {
                            grade = "F";
                       }
                      sm.setGrade(grade);
                      String gp = calculate.assignGradePoint(grade);
                      sm.setGradePoints(gp);
                      String cg = String.valueOf(Integer.parseInt(gp) * Integer.parseInt(sm.getCredit()));
                      sm.setCg(cg);
                      s.getGrandTotal().put(sem,String.valueOf(Integer.parseInt(s.getGrandTotal().get(sem))+Integer.parseInt(sm.getMax_total())));
                      s.getGrandObtained().put(sem,String.valueOf(Integer.parseInt(s.getGrandObtained().get(sem))+Integer.parseInt(calculate.extractNumber(sm.getTotal()))));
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
                        }
                        else {
                        grade = "F";
                        }
                        sm.setGrade(grade);
                        String gp = calculate.assignGradePoint(grade);
                        sm.setGradePoints(gp);
                        String cg = String.valueOf(Integer.parseInt(gp) * Integer.parseInt(sm.getCredit()));
                        sm.setCg(cg);
                         s.getGrandTotal().put(sem,String.valueOf(Integer.parseInt(s.getGrandTotal().get(sem))+Integer.parseInt(sm.getMax_total())));
                      s.getGrandObtained().put(sem,String.valueOf(Integer.parseInt(s.getGrandObtained().get(sem))+Integer.parseInt(calculate.extractNumber(sm.getTotal()))));
                    } 
                  //  System.out.println(sm.getSubject()+" : "+sm.getStudent());   
                    studentMarksService.save(sm);
                }         
               }
               }
              }
           
           // Level 2
        List<StudentMarks> listOfMarks = new ArrayList<>();
        for (StudentMarks sm : s.getMarks()){
            if(sm.getSemester().equals(sem)){
                listOfMarks.add(sm);
            }
        }
       // System.out.println("Start of Level 2, ListOFMarks : "+listOfMarks);
        
       AtomicInteger count = new AtomicInteger(1);
       AtomicInteger numbers = new AtomicInteger(0);
        
           List<StudentMarks> UpdatedlistofMarks = listOfMarks.stream().map( obj ->  
           {
                
      
               int maxTheory = Integer.parseInt(obj.getMax_theory());
               int minTheory = Integer.parseInt(obj.getMin_theory());
               int theory =Integer.parseInt(calculate.extractNumber(obj.getTheory()));
               int maxInternal = Integer.parseInt(obj.getMax_internal());
               int minInternal = Integer.parseInt(obj.getMin_internal());
               int internal = Integer.parseInt(calculate.extractNumber(obj.getInternal()));
               int maxTotal = Integer.parseInt(obj.getMax_total());
               System.out.println("Theory: " + theory + " MinTheory: " + minTheory);

                if(theory < minTheory ){
                    System.out.println("Enter in if ");
                if(count.get() <= 1 ){
                     System.out.println("Count <= 1 ");
                    numbers.set(minTheory - theory);
                System.out.println("Numbers is "+ numbers.get() +"And  10 % of MAxtheory : "+ (0.10*maxTheory));
                   if(numbers.get() <= (0.10*maxTheory)){
                           System.out.println("Enter innner if "); 
                        String newTheory = theory+"*" +(minTheory - theory);
                        obj.setTheory(newTheory);
                        count.incrementAndGet();
                        // String grade = calculate.grade(obj.getMax_internal(),obj.getMin_internal(),obj.getInternal(),obj.getMax_theory(),obj.getMin_theory(),obj.getTheory());
                        String grade = "";
                        String result = "pass";
           
                        if(calculate.extract(obj.getInternal()) < minInternal){
                            result = "fail";
                            }
               
                     
                        Float Total = Float.parseFloat(String.valueOf(internal + calculate.extract(newTheory)));
    // not required      obj.setTotal(String.valueOf(Total));
                        if (result.equals("pass")) {
                          grade = calculate.assignGrade(maxTotal, Total); 
                          }
                        else {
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
           if(internal < minInternal){
             
                if(count.get() <= 1){
                    numbers.set(minInternal - internal);
                 
               
                if(numbers.get() <= (0.10*maxInternal)){
                   
                        String newInternal = internal+"*" +(minInternal - internal);
                        obj.setInternal(newInternal);
                        count.incrementAndGet();
                        // String grade = calculate.grade(obj.getMax_internal(),obj.getMin_internal(),obj.getInternal(),obj.getMax_theory(),obj.getMin_theory(),obj.getTheory());
                        String grade = "";
                        String result = "pass";
             
                    if(calculate.extract(obj.getTheory()) < minTheory){
                       result = "fail";
                      }
                    
                    Float Total = Float.parseFloat(String.valueOf(theory + calculate.extract(newInternal)));
        //not required             obj.setTotal(calculate.extractNumber(String.valueOf(Total)));
                     if (result.equals("pass")) {
                      grade = calculate.assignGrade(maxTotal, Total); 
                     }
                     else {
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
        }).toList();
   //  System.out.println("After level 2 : "+ s.getMarks());
           // Level 3
        //   AtomicInteger countO = new AtomicInteger(1);

           List<StudentMarks> listofUpdatedMarks =UpdatedlistofMarks.stream().map(obj -> {
               int maxTotal = Integer.parseInt(obj.getMax_total());
               int total = Integer.parseInt(calculate.extractNumber(obj.getTotal()));
               int maxPractical = Integer.parseInt(obj.getMax_practical());
               int practical = Integer.parseInt(calculate.extractNumber(obj.getPractical()));
               
                int grace = (int) (0.10 * Integer.parseInt(obj.getStudent().getGrandTotal().get(sem)));
                int difference = 0;
                
                if(difference < grace){
             //    if ((countO.get()) <= 2){
                    if( obj.getGrade() != "O" && obj.getGrade() == "A+"){
                      if(obj.getMin_practical().equals("0")){
                       double value = 0.9 * maxTotal ;
                      int diff = (int) Math.round(value - total);
                       System.out.println("diff : "+ diff);
                         if(diff <= 3 ) {
                        obj.setTotal(total+"@"+diff);
                        obj.setGrade("O");
                        obj.setGradePoints("10");
                        obj.setCg(String.valueOf(Integer.parseInt(obj.getCredit())* 10));
                        s.getGrandObtained().put(sem,String.valueOf(Integer.parseInt(s.getGrandObtained().get(sem))+ diff));
                        difference += diff ;
                     //   countO.incrementAndGet();
                      }
                       }
                      else{
                          double value = 0.9 * maxPractical;
                   int diff = (int) Math.round((value -practical ));
                       System.out.println("diff : "+ diff);
                      if(diff <= 3  ) {
                        obj.setTotal(practical+"@"+diff);
                        obj.setGrade("O");
                        obj.setGradePoints("10");
                        obj.setCg(String.valueOf(Integer.parseInt(obj.getCredit())* 10));
                        s.getGrandObtained().put(sem,String.valueOf(Integer.parseInt(s.getGrandObtained().get(sem))+ diff));
                        difference += diff ;
                      //  countO.incrementAndGet();
                      } 
                      
                      }
                   }
              //  }

                }
              
                   if(difference < grace){
                    //   if ((countO.get()) <= 2){
                           if( obj.getGrade() != "A+" && obj.getGrade() == "A"){
                              if(obj.getMin_practical().equals("0")){
                        double value = 0.8 * maxTotal;
                       int diff = (int) Math.round(value - total);
                        System.out.println("diff : "+ diff);
                       if(diff <= 3 ) {
                         obj.setTotal(total+"@"+diff);
                         obj.setGrade("A+");
                         obj.setGradePoints("9");
                         obj.setCg(String.valueOf(Integer.parseInt(obj.getCredit())* 9));
                         s.getGrandObtained().put(sem,String.valueOf(Integer.parseInt(s.getGrandObtained().get(sem))+ diff));
                         difference += diff ;
                      //   countO.incrementAndGet();
                       }
                        }
                              else{
                                double value = 0.8 * maxPractical ;
                      int diff = (int) Math.round((value - practical));
                        System.out.println("diff : "+ diff);
                       if(diff <= 3 ) {
                         obj.setTotal(practical+"@"+diff);
                         obj.setGrade("A+");
                         obj.setGradePoints("9");
                         obj.setCg(String.valueOf(Integer.parseInt(obj.getCredit())* 9));
                         s.getGrandObtained().put(sem,String.valueOf(Integer.parseInt(s.getGrandObtained().get(sem))+ diff));
                         difference += diff ;
                    //     countO.incrementAndGet();
                       }  
                              }
                    }
                //       }
 
                 }
                return obj;
            }).toList();

           s.setMarks(listofUpdatedMarks);
            List<Integer> CreditPoint = listofUpdatedMarks.stream().map(cp -> Integer.parseInt(cp.getCredit())).toList();
         System.out.println("Credit : "+CreditPoint); 
         
            List<Integer> CG = listofUpdatedMarks.stream().map(cp -> Integer.parseInt(cp.getCg())).toList();
         System.out.println("CG : "+CG); 
         
          String CreditPoints = CG.contains(0) ? "-" : String.valueOf(CreditPoint.stream().mapToInt(Integer::intValue).sum());
      System.out.println("sum of credit : "+CreditPoints); 
          s.getCreditPoints().put(sem,CreditPoints);
         
         String CGs = CG.contains(0) ? "-" :String.valueOf(CG.stream().mapToInt(Integer::intValue).sum());
      System.out.println("sum of cg : "+CGs); 
          s.getCG().put(sem,CGs);  
           String spgi= "-";
          if(!CGs.equals("-")){
          float spg = (float)(Integer.parseInt(CGs)/(float)Integer.parseInt(CreditPoints));
           spgi = String.valueOf(spg);
          }
          System.out.println("spgi : "+ spgi);
          s.getSGPI().put(sem,spgi);
        
          s.getSem().put(sem, spgi);
          String Result = "F";
          if(!spgi.equals("-")){
          Result = String.valueOf(calculate.assignGrade(spgi));
          }
          System.out.println("result : "+Result);
          s.getResult().put(sem,Result);
          
          String pdf = pdfGeneratorService.generateMarksheetPdf(s,sem,marksheet.getUniversity() , marksheet.getCollegeName() , marksheet.getCollegeAddress() ,marksheet.getExamAppearYear() , marksheet.getPlace() , marksheet.getDate() , universityLogo , collegeLogo , collegeSeal ,checkedBy , principal , BOEE );
         s.getMarksheet().put(sem, pdf);
          
       }
    
  

    
         
           return ResponseEntity.ok("ok"+ students);
    }
    
//     @GetMapping("/pdf")
//    public ResponseEntity<?> generateMarksheetPdf(
//           ) throws IOException {
//             Course existingCourse = courseService.getCourseByNameAndAcademicYear("BSC IT","2025-26");
//             
//              if (existingCourse == null) {
//        return ResponseEntity.badRequest().body("A course with the specified name and academic year does not exist.");
//    }
// 
//             
//              List<Student> student = studentService.getAllStudentsOf(existingCourse)
//                                    .stream()
//                                    .filter(stud -> stud.isActive())
//                                    .collect(Collectors.toList());
//        for (Student s : student){
//            
//         
//        // Example Table Data (Replace with dynamic student marks data)
//        
//           String pdfBytes = pdfGeneratorService.generateMarksheetPdf(s,"Semester 1","October 25-26");
//     return ResponseEntity.ok()
//                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=marksheet.pdf")
//                .contentType(MediaType.APPLICATION_PDF)
//                .body(pdfBytes);
//                
//        }
//
//        return ResponseEntity.ok().body("OK");
//    }
    
 // ================================================================================================================================================================================
 
    @GetMapping("/heelo")
    public ResponseEntity<?> heelo(){
        return ResponseEntity.ok().body("Hello");
    }
     @GetMapping("/{courseName}/{academicYear}/{sem}/{pnr}")
    public ResponseEntity<?> getPdfFile(@PathVariable String courseName,
            @PathVariable String academicYear,
            @PathVariable String sem,
            @PathVariable String pnr) {
        // Get the file URL from the database
        System.out.println("YUP");
        Course existingCourse = courseService.getCourseByNameAndAcademicYear(courseName, academicYear);
        if (existingCourse == null) {
            return ResponseEntity.badRequest().body("A course with the given name and academic year does not exist.");
        }

        List<Student> student = studentService.getAllStudentsOf(existingCourse);
        Student students = (Student) student.stream()
                .filter(stud -> stud.isActive() && stud.getPnr().equals(pnr) )
                .findFirst()
                .orElse(null);
         if (students == null) {
        return ResponseEntity.badRequest().body("No active student found with the given PNR '" + pnr + "'.");
    }
        String fileUrl = students.getMarksheet().get(sem);// This is where the URL is stored in the DB
        
        if (fileUrl == null || fileUrl.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(null);
        }

        try {
            // Construct the full file path, assuming the file is located in D: directory
            Path filePath = Paths.get(fileUrl).normalize();

            // Check if the file exists
            Resource resource = new UrlResource(filePath.toUri());
            if (resource.exists() && resource.isReadable()) {
                // Set the content disposition as attachment to prompt the user to download the file
                return ResponseEntity.ok()
                        .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + filePath.getFileName().toString() + "\"")
                        .body(resource);
            } else {
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Marksheet Not found ");
            }
        } catch (IOException ex) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }  
    
    
    @GetMapping("/{courseName}/{academicYear}/{sem}")
    public ResponseEntity<?> getALLPdfFile(@PathVariable String courseName,
            @PathVariable String academicYear,
            @PathVariable String sem) throws IOException {
        // Get the file URL from the database
       
        Course existingCourse = courseService.getCourseByNameAndAcademicYear(courseName, academicYear);
        if (existingCourse == null) {
            return ResponseEntity.badRequest().body("A course with the given name and academic year does not exist.");
        }

       List<Student> students = studentService.getAllStudentsOf(existingCourse)
               .stream()
               .filter(stud -> stud.isActive())
               .collect(Collectors.toList());
             
               
         if (students == null) {
        return ResponseEntity.badRequest().body("No active student found ");
    }
        List<String> fileUrl  = new ArrayList<>();
        
        for (Student s : students){
            if(s.getMarksheet().get(sem) != null ){
            fileUrl.add(s.getMarksheet().get(sem));
            }
        }
            
        
        if (fileUrl == null || fileUrl.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Marksheet not found ");
        }
        
            String uploadDirectory = "D:/merged_files/";

            // Create Path object using Paths.get() from uploadDirectory String
            Path path =  Paths.get(uploadDirectory);

            // Ensure the directory exists, create it if not
            if (!Files.exists(path)) {
                Files.createDirectories(path);
            }
        // Define the path for the merged output PDF
        String outputPdfPath = "D:/merged_files/" + courseName + "_" + academicYear + "_" + sem + ".pdf";

        try {
            // Merge the PDFs
            pdfGeneratorService.mergePdfs(fileUrl, outputPdfPath);

            // Serve the merged PDF as a response
            File file = new File(outputPdfPath);
            if (file.exists()) {
                Resource resource = new UrlResource(file.toURI());
                return ResponseEntity.ok()
                        .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + file.getName() + "\"")
                        .body(resource);
            } else {
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error merging PDF files.");
            }

        } catch (IOException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error while processing the PDFs: " + e.getMessage());
        }
    }  
    
    
          // Helper function to remove the image prefix and decode
    public static byte[] decodeBase64Image(String imageData) {
        if (imageData != null) {
            // Check and remove any of the common data:image prefixes
            if (imageData.startsWith("data:image/jpeg;base64,")) {
                imageData = imageData.replace("data:image/jpeg;base64,", "");
            } else if (imageData.startsWith("data:image/jpg;base64,")) {
                imageData = imageData.replace("data:image/jpg;base64,", "");
            } else if (imageData.startsWith("data:image/png;base64,")) {
                imageData = imageData.replace("data:image/png;base64,", "");
            }
            // Decode the cleaned Base64 string
            return Base64.getDecoder().decode(imageData);
        }
        return null; // return null if the imageData is null or empty
    }
    

    
    
    
}
  
    

