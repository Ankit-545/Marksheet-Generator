package com.example.Main.Model;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;
import lombok.Data;
import lombok.ToString;

@Entity
@Table(name = "subject")
@Data
public class Subject {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) // Auto-generated ID
    private Long id;

    @ManyToOne // Many subjects can belong to one semester
    @JoinColumn(name = "semester_id", nullable = false) // Foreign key to Semester
    @JsonBackReference
    private Semester semester;

    @OneToMany(mappedBy = "subject", cascade = CascadeType.ALL, fetch = FetchType.EAGER)
    @JsonManagedReference
    @ToString.Exclude // Prevents circular reference in toString
    private List<SubjectMarks> subjectMarks = new ArrayList<>(); // Each subject can have different marks

    private String name;

    private String subjectCode;
    
    private String credit ;
}
