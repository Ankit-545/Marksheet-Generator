package com.example.Main.Model;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.CascadeType;
import jakarta.persistence.CollectionTable;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import java.util.ArrayList;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.MapKeyColumn;
import java.util.HashMap;
import java.util.Map;

@Entity
@Table(name = "student")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Student {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long studentId;

    @Column(unique = true)
    private String pnr;

    private String seatNo;

    private String name;

    private String academicYear;

     @ElementCollection
    @MapKeyColumn( name = "sem" , nullable = true) // Making the 'key' column nullable
    @Column(name = "sgpi", nullable = true) // Making the 'value' column nullable
     @CollectionTable(name = "student_sem", joinColumns = @JoinColumn(name = "student_student_id"))
    private Map<String, String> sem = new HashMap<>(); // Using HashMap

    @ManyToOne // Many student can belong to one course
    @JoinColumn(name = "course_id", nullable = false) // Foreign key to Course
    @JsonBackReference
    private Course course;

    @OneToMany(mappedBy = "student", cascade = CascadeType.ALL, fetch = FetchType.EAGER)
    @JsonManagedReference
    @ToString.Exclude // Prevents circular reference in toString
    private List<StudentMarks> marks = new ArrayList<>();
    
    private String profile ;

    private String creditPoints ;
    
    private String CG ;
    
    private String SGPI ;
    
    private String result ;

        
    @Column( columnDefinition = "VARCHAR(255) DEFAULT '0'")
    private String grandTotal = "0" ;
    
    @Column( columnDefinition = "VARCHAR(255) DEFAULT '0'")
    private String grandObtained = "0";
    
    @Column( columnDefinition = "boolean DEFAULT true ")
    private boolean isActive = true ;
}
