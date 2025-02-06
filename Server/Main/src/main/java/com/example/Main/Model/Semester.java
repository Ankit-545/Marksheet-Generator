package com.example.Main.Model;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import lombok.Data;
import lombok.ToString;

@Entity
@Table(name = "semester")
@Data
public class Semester {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) // Auto-generated ID
    private Long id;

    @ManyToOne // Many semesters can belong to one syllabus
    @JoinColumn(name = "syllabus_id", nullable = false) // Foreign key to Syllabus 
    @JsonBackReference
    private Syllabus syllabus;
    
    private String name ; 

    @OneToMany(mappedBy = "semester", cascade = CascadeType.ALL, fetch = FetchType.EAGER)
    @JsonManagedReference
    @ToString.Exclude // Prevents circular reference in toString
    private List<Subject> subjects = new ArrayList<>(); // Each semester has many subjects
    
    private LocalDateTime startDate;
      
    private LocalDateTime endDate ;
}
