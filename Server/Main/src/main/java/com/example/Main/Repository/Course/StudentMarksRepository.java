

package com.example.Main.Repository.Course;

import com.example.Main.Model.StudentMarks;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface StudentMarksRepository extends JpaRepository<StudentMarks, Long> {
    
    @Override
    public void delete(StudentMarks sm);
    
}
