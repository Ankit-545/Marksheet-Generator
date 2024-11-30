package com.example.Main.Services;

import com.example.Main.Model.Semester;
import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Service;


@Service
public interface SemesterService {
    
   public Semester saveSemester(Semester semester);
    
   public List<Semester> getAllSemesters();
    
   public Optional<Semester> getSemesterById(Long id);
   
   public void deleteSemester(Long id);
   
   public void deleteSemester(Semester semester);

    
}
