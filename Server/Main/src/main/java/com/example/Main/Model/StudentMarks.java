
package com.example.Main.Model;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;


@Entity
@Table(name = "student_marks")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class StudentMarks {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long studentMarksId;
     
      
    @ManyToOne // Each set of marks belongs to one subject
    @JoinColumn(name = "student_id", nullable = false) // Foreign key to Subject
    @JsonBackReference
      private Student student;
    
      
      private String subject;
      
      private String credit ;
    
      private String subjectCode ;
      
      private String theory;
      
      private String internal;
      
      private String practical;

      private String min_theory;
      
      private String min_internal;
      
      private String min_practical;
      
      private String max_theory;
      
      private String max_internal;
      
      private String max_practical;
      
      private String grade ;
    
      private String gradePoints ;
    
      private String cg ;
      
      private String total;
              
      
}
