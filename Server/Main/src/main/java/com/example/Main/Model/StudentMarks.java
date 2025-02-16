
package com.example.Main.Model;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.Column;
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
      
      @Column( columnDefinition = "VARCHAR(255) DEFAULT '0'")
      private String theory = "0";
     
      @Column( columnDefinition = "VARCHAR(255) DEFAULT '0'")
      private String internal = "0";
      
      @Column(nullable = false, columnDefinition = "VARCHAR(255) DEFAULT '0'")
      private String practical = "0";

     @Column(nullable = false, columnDefinition = "VARCHAR(255) DEFAULT '0'")
      private String min_theory = "0";
      
     @Column(nullable = false, columnDefinition = "VARCHAR(255) DEFAULT '0'")
      private String min_internal = "0";
      
      @Column(nullable = false, columnDefinition = "VARCHAR(255) DEFAULT '0'")
      private String min_practical = "0";
      
      @Column(nullable = false, columnDefinition = "VARCHAR(255) DEFAULT '0'")
      private String max_theory = "0";
      
      @Column(nullable = false, columnDefinition = "VARCHAR(255) DEFAULT '0'")
      private String max_internal = "0";
      
      @Column(nullable = false, columnDefinition = "VARCHAR(255) DEFAULT '0'")
      private String max_practical = "0";
      
      private String grade  = "0" ;
    
      private String gradePoints  = "0" ;
    
      private String cg  = "0" ;

      private String max_total  = "0";
       
      private String min_total  = "0";
      
      private String total  = "0";
              
       // Setter to ensure null values are replaced by '0'
    public void setTheory(String theory) {
        this.theory = (theory == null || theory.isEmpty()) ? "0" : theory;
    }

    public void setInternal(String internal) {
        this.internal = (internal == null || internal.isEmpty()) ? "0" : internal;
    }

    public void setPractical(String practical) {
        this.practical = (practical == null || practical.isEmpty()) ? "0" : practical;
    }

    public void setMinTheory(String minTheory) {
        this.min_theory = (minTheory == null || minTheory.isEmpty()) ? "0" : minTheory;
    }

    public void setMinInternal(String minInternal) {
        this.min_internal = (minInternal == null || minInternal.isEmpty()) ? "0" : minInternal;
    }

    public void setMinPractical(String minPractical) {
        this.min_practical = (minPractical == null || minPractical.isEmpty()) ? "0" : minPractical;
    }

    public void setMaxTheory(String maxTheory) {
        this.max_theory = (maxTheory == null || maxTheory.isEmpty()) ? "0" : maxTheory;
    }

    public void setMaxInternal(String maxInternal) {
        this.max_internal = (maxInternal == null || maxInternal.isEmpty()) ? "0" : maxInternal;
    }

    public void setMaxPractical(String maxPractical) {
        this.max_practical = (maxPractical == null || maxPractical.isEmpty()) ? "0" : maxPractical;
    }

}
