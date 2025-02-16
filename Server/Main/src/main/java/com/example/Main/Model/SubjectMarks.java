package com.example.Main.Model;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "subject_marks")
@Data
public class SubjectMarks {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) // Auto-generated ID
    private Long id;

    @ManyToOne // Each set of marks belongs to one subject
    @JoinColumn(name = "subject_id", nullable = false) // Foreign key to Subject
    @JsonBackReference
    private Subject subject;
    
    private String credit ;
        
    private String subjectCode ;

    private String internal;

    
    private String practical;

    private String theory;
    
    private String min_internal ;
    
    private String min_practical ;
    
    private String min_theory ;
    
}

