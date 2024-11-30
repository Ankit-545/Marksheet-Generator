
package com.example.Main;


public class Calculate {
    
    public String grade(String maxInternal, String minInternal, String Internal, String maxTheory, String minTheory, String Theory  ){
        String grade="";
        float gradePoint =  0.0f;
        String result = "pass";
        int maxTotal = 0;
        int minTotal = 0;
        float Total = 0;
        
        
        
        
        if( Integer.parseInt(Internal) < Integer.parseInt(minInternal)){
            Internal = Internal + "F"; 
            result= "fail";
        }
        if (Integer.parseInt(Theory) < Integer.parseInt(minTheory)){
            if(Integer.parseInt(Theory) < (Integer.parseInt(minTheory)-3)){
                Theory += "F";
                result= "fail";
            }
            else{
                Theory=minTheory;
            }  
        }
        
        maxTotal = Integer.parseInt(maxInternal) + Integer.parseInt(maxTheory);
        minTotal = Integer.parseInt(minInternal) + Integer.parseInt(minTheory);
        Total = Float.parseFloat(Internal) + Float.parseFloat(Theory);
        
        if (result.equals("pass")){
            
           grade = assignGrade(maxTotal,Total); 
            
        }
        else{
            grade = "F";
        }
        
        gradePoint = assignGradePoint( grade );
        
        
        
        
       
        
        
        
    
    return "";
    
    }
    
    
    
    

    private String assignGrade(int maxTotal, float Total) {
    
        int value = Math.round((float)(Total/maxTotal)*100);
        
        if (value >= 80 ){
            return "O";     
        }
        else if (value >= 70){
            return "A+";
        }
        else if (value >= 60){
            return "A";
        }
        else if (value >= 55){
            return "B+";
        }
        else if (value >= 50){
            return "B";
        }   
        else if (value >= 45){
            return "C";
        }
        else if (value >= 40){
            return "D";
        }
        return "F";
    }

    private float assignGradePoint(String grade) {
         switch (grade){
             
         }
    }

    
}
