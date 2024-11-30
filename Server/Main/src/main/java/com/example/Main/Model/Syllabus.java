package com.example.Main.Model;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;
import lombok.Data;
import lombok.ToString;

@Entity
@Table(name = "syllabus")
@Data
public class Syllabus {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) // Auto-generated ID
    private Long id;

    @ManyToOne // Many syllabi can belong to one course
    @JoinColumn(name = "course_id", nullable = false) // Foreign key to Course
    @JsonBackReference
    private Course course;
    
    @Column(name= "syllabus_year")
    private String year; 

    @OneToMany(mappedBy = "syllabus", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JsonManagedReference
    @ToString.Exclude // Prevents circular reference in toString
    private List<Semester> semesters = new ArrayList<>(); // Syllabus can have multiple semesters
}
