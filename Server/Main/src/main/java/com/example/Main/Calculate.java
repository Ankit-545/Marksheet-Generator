
package com.example.Main;

import org.springframework.stereotype.Service;

@Service
public class Calculate {

  
    public String assignGrade(int maxTotal, float Total) {

        int value = Math.round((float) (Total / maxTotal) * 100);

        if (value >= 90) {
            return "O";
        } else if (value >= 80) {
            return "A+";
        } else if (value >= 70) {
            return "A";
        } else if (value >= 60) {
            return "B+";
        } else if (value >= 55) {
            return "B";
        } else if (value >= 50) {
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
    
public String extractNumber(String input) {
    // Extract the numeric part until the first non-digit character is encountered
    String numericPart = input.replaceAll("^[^0-9]*([0-9]+).*", "$1");
    return numericPart.isEmpty() ? "0" : numericPart; // Return "0" if no numbers found
}

  public double extractAndSumNumbers(String input) {
    // Split the string by '@' and get the numeric parts
    String[] parts = input.split("@");

    // Ensure both parts exist before processing
    if (parts.length == 2) {
        // Extract the numeric parts and handle them as needed
        double firstNumber = Double.parseDouble(extractNumber(parts[0]));
        double secondNumber = Double.parseDouble(extractNumber(parts[1]));

        // Return the sum of the two numbers as a double
        return firstNumber + secondNumber;
    } else {
        return 0.0;  // Return 0 if the input doesn't match the expected format
    }
}

  public int extract (String input){
       if (input.contains("*")) {
        String[] parts = input.split("\\*"); // Escape '*' since it's a special character in regex
        if (parts.length == 2) {
            int firstNumber = Integer.parseInt(extractNumber(parts[0]));
            int secondNumber = Integer.parseInt(extractNumber(parts[1]));
            return firstNumber + secondNumber;
        }
    }
       return Integer.parseInt(extractNumber(input));
  }

}
