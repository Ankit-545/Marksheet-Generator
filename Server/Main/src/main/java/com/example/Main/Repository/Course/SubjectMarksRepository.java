package com.example.Main.Repository.Course;

import com.example.Main.Model.SubjectMarks;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SubjectMarksRepository extends JpaRepository<SubjectMarks,Long> {
    
}
