
package com.example.Main.Model;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonManagedReference;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;


@Entity
@Table(name = "user")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class User {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;
    
    private String firstName;
    
    private String lastName;
    
    @Column(unique = true)
    private String email;
    
    private String password;
    
   @ManyToOne // Many user can belong to one course
   @JoinColumn(name = "course_id", nullable = false) // Foreign key to Course
   @JsonBackReference
   private Course course;
    // @ManyToMany  (fetch = FetchType.EAGER)
    // @JoinTable(
    //     name = "user_course", // Join table name
    //     joinColumns = @JoinColumn(name = "user_id"), // Foreign key for User
    //     inverseJoinColumns = @JoinColumn(name = "course_id") // Foreign key for Course
    // )
   
    // private List<Course> course ;
    
    private String dept;
    
    private String role;
    
    private Set<String> sem = new HashSet<>();

    private List<String> Subject = new ArrayList<>();
    
    private List<String> subjectCode = new ArrayList<>();

}