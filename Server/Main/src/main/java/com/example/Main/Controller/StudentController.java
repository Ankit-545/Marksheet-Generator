
package com.example.Main.Controller;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.multipart.MultipartHttpServletRequest;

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

        Student existingStudent;
        for (Student student : students) {
            existingStudent = studentService.findByPnr(student.getPnr());
            if (existingStudent != null) {
                return ResponseEntity.badRequest()
                        .body("Student with PNR " + student.getPnr() + " already exists ");
            }
            student.setCourse(existingCourse);
                    // Generate password: first 3 characters of the name + last 4 digits of PNR
        String namePart = student.getName().length() >= 3 ? student.getName().substring(0, 3) : student.getName();
        String pnrPart = student.getPnr().length() >= 4 ? student.getPnr().substring(student.getPnr().length() - 4) : student.getPnr();
        String password = namePart + pnrPart;

        // Set the password for the student
        student.setPassword(password);

        }
        

        studentService.saveStudent(students);

        return ResponseEntity.ok("Student Saved Sucessfully" + students);
    }
    
     // Endpoint to handle multiple file uploads
    @PostMapping("/upload/{courseName}/{academicYear}")
    public ResponseEntity<?> uploadStudentPhotos(MultipartHttpServletRequest request , @PathVariable String courseName,
            @PathVariable String academicYear) {
          // Check if the course exists
        Course existingCourse = courseService.getCourseByNameAndAcademicYear(courseName, academicYear);

        if (existingCourse == null) {
            return ResponseEntity.badRequest()
                    .body("A course with the specified name and academic year does not exist.");
        }
         List<Student> students = studentService.getAllStudentsOf(existingCourse).stream().filter(stud -> stud.isActive()).collect(Collectors.toList());
        for(Student s : students){
            s.getPnr();
        }
        try {
            // Define the directory where the images will be saved
            String uploadDirectory = "D:/student_photos/";

            // Create Path object using Paths.get() from uploadDirectory String
            Path path =  Paths.get(uploadDirectory);

            // Ensure the directory exists, create it if not
            if (!Files.exists(path)) {
                Files.createDirectories(path);
            }

            // Get all files from the request
            Iterator<String> fileNames = request.getFileNames();
            while (fileNames.hasNext()) {
                String fileName = fileNames.next();
                MultipartFile file = request.getFile(fileName);
                if (file != null) {
                    // Extract the PNR from the filename (assuming the filename is PNR.extension)
                    String originalFileName = file.getOriginalFilename();
                    String pnr = originalFileName.split("\\.")[0];  // Extract PNR before the file extension
                    String extension = originalFileName.split("\\.")[1];  // Extract file extension

                    // Save the image with PNR as filename
                    Path filePath = (Path) Paths.get(uploadDirectory, pnr + "." + extension);
                    file.transferTo(filePath.toFile());

                    // Construct the file URL to store in the database (you can use a relative path or full path)
                    String fileUrl = "D:/student_photos/" + pnr + "." + extension;

                    // Find the student by PNR and update profile URL
                    Student student = studentService.findByPnr(pnr);
                    System.out.println("Student :"+ student);
                     // Check if the student with the PNR exists in the list of active students
                Optional<Student> studentOpt = students.stream().filter(st -> st.getPnr().equals(pnr)).findFirst();

                if (!studentOpt.isPresent()) {
                    // If no student is found with the given PNR, return an error response
                    return ResponseEntity.badRequest().body("No active student found with PNR: " + pnr);
                }
                    if (student != null) {
                        student.setProfile(fileUrl); // Update profile with the file path
                        studentService.save(student); // Save updated student entity
                    }
                }
            }

          
        } catch (IOException e) {
            e.printStackTrace();
         return   ResponseEntity.badRequest().body("Failed to upload files!");
        } catch (Exception e) {
            e.printStackTrace();
            return  ResponseEntity.badRequest().body("An unexpected error occurred!");
            
        }
         return  ResponseEntity.ok().body("Files uploaded and URLs updated successfully!");
    }

    
     @GetMapping("/{pnr}/image")
    public ResponseEntity<Resource> getStudentImage(@PathVariable String pnr) {
        try {
            // Find student by PNR from your database (assuming you have a method for that)
            Student student = studentService.findByPnr(pnr); // Find the student by their PNR

            if (student == null || student.getProfile() == null) {
                // Return 404 if student not found or image not found
                return ResponseEntity.notFound().build();
            }

            // Get the file path (which is already stored in the student's profile)
            String filePath = student.getProfile();  // e.g., D:/student_photos/23031151037.jpeg

            // Check if the file exists
            Path imagePath = Paths.get(filePath).normalize();
            Resource resource = new UrlResource(imagePath.toUri());

            if (resource.exists() && resource.isReadable()) {
                // Determine the file extension (if needed)
                String extension = filePath.substring(filePath.lastIndexOf(".") + 1);
                MediaType mediaType = MediaType.IMAGE_JPEG;  // Default to JPEG. Adjust for your file type.

                if (extension.equalsIgnoreCase("png")) {
                    mediaType = MediaType.IMAGE_PNG;
                } else if (extension.equalsIgnoreCase("gif")) {
                    mediaType = MediaType.IMAGE_GIF;
                }

                // Return the image resource with proper content type
                return ResponseEntity.ok()
                        .contentType(mediaType)
                        .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + filePath + "\"")
                        .body(resource);
            } else {
                return ResponseEntity.notFound().build(); // Image not found
            }

        } catch (IOException e) {
            // Handle error, e.g., if the file path is incorrect
            return ResponseEntity.internalServerError().build();
        }
    }

    
    // For deleting the particular student
    @PutMapping("/delete/{courseName}/{academicYear}/{pnr}")
    public ResponseEntity<?> DeleteStudentToCourse(
            @PathVariable String courseName,
            @PathVariable String academicYear,
            @PathVariable String pnr
            ) {
        Course existingCourse = courseService.getCourseByNameAndAcademicYear(courseName, academicYear);
        if (existingCourse == null) {
            return ResponseEntity.badRequest()
                    .body("A course with the specified name and academic year does not exist.");
        }
    
          Student existingStudent = studentService.findByPnr(pnr);
            if (existingStudent != null) {
                existingStudent.setActive(false);
               studentService.save(existingStudent);
               return ResponseEntity.ok().body("Student Deleted Successfully");           
            }
            return ResponseEntity.badRequest().body("Student Not Found");
    }
    // Deleting the list of the student 
        @DeleteMapping("/delete/{courseName}/{academicYear}")
    public ResponseEntity<?> DeleteStudents(
            @PathVariable String courseName,
            @PathVariable String academicYear,
            @RequestBody List<Student> students
            ) {
                System.out.println("Enter in Method ");
       
        Course existingCourse = courseService.getCourseByNameAndAcademicYear(courseName, academicYear);
        if (existingCourse == null) {
            return ResponseEntity.badRequest()
                    .body("A course with the specified name and academic year does not exist.");
        }
    
      
            Student existingStudent;
        for (Student student : students) {
            existingStudent = studentService.findByPnr(student.getPnr());
            if (existingStudent != null) {
                 existingStudent.setActive(false);
               studentService.save(existingStudent);        
            }
            else{
               return ResponseEntity.badRequest().body("Student with PNR "+ student.getPnr()+" Not Found"); 
            }
        } 
         return ResponseEntity.ok().body("Student Deleted Successfully");
            
    }
    
    // Returns the list of student of particular course and adcademic year
    @GetMapping("/get/{courseName}/{academicYear}")
    public ResponseEntity<?> getSyllabusByCourse(
            @PathVariable String courseName,
            @PathVariable String academicYear) {

        Course existingCourse = courseService.getCourseByNameAndAcademicYear(courseName, academicYear);
        if (existingCourse == null) {
            return ResponseEntity.badRequest().body("A course with the given name and academic year does not exist.");
        }

        List<Student> student = studentService.getAllStudentsOf(existingCourse);
        List<Student> students = student.stream()
                .filter(stud -> stud.isActive() )
                .collect(Collectors.toList());
//   Already written code don't know why this is written 
//        for (Student s : students) {
//            s.setCourse(existingCourse);
//        }

        return ResponseEntity.ok(students);
    }
    
        // Returns the list of student Marks of student of particular  course and adcademic year
    @GetMapping("/get/{courseName}/{academicYear}/{sem}/{pnr}")
    public ResponseEntity<?> getStudentMarks(
            @PathVariable String courseName,
            @PathVariable String academicYear,
            @PathVariable String sem,
            @PathVariable String pnr) {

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
         
         List<StudentMarks> sm = students.getMarks().stream()
            .filter(mark -> mark.getSemester().equals(sem))
            .collect(Collectors.toList());
        if(sm.isEmpty()){
             return ResponseEntity.badRequest().body("No marks found for student in " + sem + ".");
        }
        return ResponseEntity.ok(sm);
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
                .filter(stud -> stud.isActive())
                .collect(Collectors.toList());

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
                    st = studentService.findByPnr(s.getPnr());

                    // Update marks for the student
                
                    for (StudentMarks sm : ss.getMarks()) {
                        for (StudentMarks esm : s.getMarks()){
                    System.out.println("ESM : "+esm);
                        //
                           if (esm.getSubjectCode().equals(subjectCode) /*&& esm.getSemester().equals(sem)*/) {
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
                        newMarks.setSemester(sem);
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
                .filter(stud -> stud.isActive())
                .collect(Collectors.toList());

        for (Student s : students) {
            for (StudentMarks sm : s.getMarks()) {
                if (sm.getSubjectCode().equals(subjectCode) /*&& sm.getSemester().equals(sem)*/) {
                    System.out.println("delete SM:" + sm);
                    studentMarksService.delete(sm);
                }
                
            }
            
        }
        return ResponseEntity.ok().body("Subject Marks Deleted Successfully");
    }



    
    // student Login 
    @PostMapping("/login")
    public ResponseEntity<?> studentLogin(@RequestBody Student s){
       Student stud =  studentService.findByPnr(s.getPnr());
       if (stud.getPnr().equals(s.getPnr())){
           if(stud.getPassword().equals(s.getPassword())){
               return ResponseEntity.ok().body(s);
           }else{
                 return ResponseEntity.badRequest().body("Password is invalid");
           }
           
       }
       else{
           return ResponseEntity.badRequest().body("PNR is invalid");
       }
        
  
    }
}


