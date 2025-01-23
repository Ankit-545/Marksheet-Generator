
package com.example.Main;

import org.springframework.stereotype.Service;

@Service
public class Calculate {

    public String grade(String maxInternal, String minInternal, String Internal, String maxTheory, String minTheory,
            String Theory) {
        String grade = "";
        String result = "pass";
        int maxTotal = 0;
        int minTotal = 0;
        float Total = 0;

        if (Integer.parseInt(Internal) < Integer.parseInt(minInternal)) {
            Internal = Internal + "F";
            result = "fail";
        }
        if (Integer.parseInt(Theory) < Integer.parseInt(minTheory)) {
            if (Integer.parseInt(Theory) < (Integer.parseInt(minTheory) - 3)) {
                Theory += "F";
                result = "fail";
            } else {
                Theory = minTheory;
            }
        }

        maxTotal = Integer.parseInt(maxInternal) + Integer.parseInt(maxTheory);
        minTotal = Integer.parseInt(minInternal) + Integer.parseInt(minTheory);
        Total = Float.parseFloat(Internal) + Float.parseFloat(Theory);

        if (result.equals("pass")) {

            grade = assignGrade(maxTotal, Total);

        } else {
            grade = "F";
        }

        return grade;

    }

    private String assignGrade(int maxTotal, float Total) {

        int value = Math.round((float) (Total / maxTotal) * 100);

        if (value >= 80) {
            return "O";
        } else if (value >= 70) {
            return "A+";
        } else if (value >= 60) {
            return "A";
        } else if (value >= 55) {
            return "B+";
        } else if (value >= 50) {
            return "B";
        } else if (value >= 45) {
            return "C";
        } else if (value >= 40) {
            return "D";
        }
        return "F";
    }

    public String assignGradePoint(String grade) {
        switch (grade) {
            case "O":
                return "10";
            case "A+":
                return "9";
            case "A":
                return "8";
            case "B+":
                return "7";
            case "B":
                return "6";
            case "C":
                return "5";
            case "D":
                return "4";
            default:
                return "0";  
        }
      
    }

    public String grade(String max_practical, String min_practical, String practical) {
       String grade = "";
        String result = "pass";


        if (Integer.parseInt(practical) < Integer.parseInt(min_practical)) {
            practical = practical + "F";
            result = "fail";
        }
       
        if (result.equals("pass")) {

            grade = assignGrade(Integer.parseInt(max_practical), Float.parseFloat(practical));

        } else {
            grade = "F";
        }

        return grade;  }

    public String assignGrade(String spgi) {
      float value = Float.parseFloat(spgi);
        if (value == 10.0) {
            return "O";
        } else if (value >= 9.0) {
            return "A+";
        } else if (value >= 8.0) {
            return "A";
        } else if (value >= 7.0) {
            return "B+";
        } else if (value >= 6.0) {
            return "B";
        } else if (value >= 5.0) {
            return "C";
        } else if (value >= 4.0) {
            return "D";
        }
        return "F";
    }

}
