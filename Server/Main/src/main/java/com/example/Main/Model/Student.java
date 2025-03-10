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
    
    private String abcNumber ;

    @ElementCollection(fetch = FetchType.EAGER)
    @MapKeyColumn(name = "sem", nullable = true)
    @Column(name = "sgpi", nullable = true)
    @CollectionTable(name = "student_sem", joinColumns = @JoinColumn(name = "student_student_id"))
    private Map<String, String> sem = new HashMap<>(); // Using HashMap for 'sem'

    @ManyToOne
    @JoinColumn(name = "course_id", nullable = false) // Foreign key to Course
    @JsonBackReference
    private Course course;

    @OneToMany(mappedBy = "student", cascade = CascadeType.ALL, fetch = FetchType.EAGER)
    @JsonManagedReference
    @ToString.Exclude
    private List<StudentMarks> marks = new ArrayList<>();

    private String profile;

    @ElementCollection(fetch = FetchType.EAGER)
    @MapKeyColumn(name = "creditPoints_key", nullable = true)
    @Column(name = "creditPoints_value", nullable = true)
    @CollectionTable(name = "student_credit_points", joinColumns = @JoinColumn(name = "student_student_id"))
    private Map<String, String> creditPoints = new HashMap<>(); // Using HashMap for 'creditPoints'

    @ElementCollection(fetch = FetchType.EAGER)
    @MapKeyColumn(name = "CG_key", nullable = true)
    @Column(name = "CG_value", nullable = true)
    @CollectionTable(name = "student_cg", joinColumns = @JoinColumn(name = "student_student_id"))
    private Map<String, String> CG = new HashMap<>(); // Using HashMap for 'CG'

    @ElementCollection(fetch = FetchType.EAGER)
    @MapKeyColumn(name = "SGPI_key", nullable = true)
    @Column(name = "SGPI_value", nullable = true)
    @CollectionTable(name = "student_sgpi", joinColumns = @JoinColumn(name = "student_student_id"))
    private Map<String, String> SGPI = new HashMap<>(); // Using HashMap for 'SGPI'

    @ElementCollection(fetch = FetchType.EAGER)
    @MapKeyColumn(name = "result_key", nullable = true)
    @Column(name = "result_value", nullable = true)
    @CollectionTable(name = "student_result", joinColumns = @JoinColumn(name = "student_student_id"))
    private Map<String, String> result = new HashMap<>(); // Using HashMap for 'result'

    @ElementCollection(fetch = FetchType.EAGER)
    @MapKeyColumn(name = "grandTotal_key", nullable = true)
    @Column(name = "grandTotal_value", nullable = true)
    @CollectionTable(name = "student_grand_total", joinColumns = @JoinColumn(name = "student_student_id"))
    private Map<String, String> grandTotal = new HashMap<>(); // Using HashMap for 'grandTotal'

    @ElementCollection(fetch = FetchType.EAGER)
    @MapKeyColumn(name = "grandObtained_key", nullable = true)
    @Column(name = "grandObtained_value", nullable = true)
    @CollectionTable(name = "student_grand_obtained", joinColumns = @JoinColumn(name = "student_student_id"))
    private Map<String, String> grandObtained = new HashMap<>(); // Using HashMap for 'grandObtained'

    @ElementCollection(fetch = FetchType.EAGER)
    @MapKeyColumn(name = "marksheet_key", nullable = true)
    @Column(name = "marksheet_value", nullable = true)
    @CollectionTable(name = "student_marksheet", joinColumns = @JoinColumn(name = "student_student_id"))
    private Map<String, String> marksheet = new HashMap<>(); // Using HashMap for 'grandObtained'

    @Column(columnDefinition = "boolean DEFAULT true")
    private boolean isActive = true;
    
    private String password ;
    
    private String abc ;
}
