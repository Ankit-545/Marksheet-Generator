
package com.example.Main.Services;

import com.example.Main.Model.StudentMarks;
import org.springframework.stereotype.Service;


@Service
public interface StudentMarksService {
    
    public void save(StudentMarks studentMarks);

    public void delete(StudentMarks sm);
    
}
