
package com.example.Main.Model;

import java.util.List;


public class Marksheet {
    
  private String universityLogo ;  
  
  private String collegeLogo ;
  
  private String university ;
  
  private String collegeName;
  
  private String collegeAddress ;
  
  private String place ;
  
  private String date ;
  
  private String examAppearYear ;
  
  private String sealUniversity ;
  
  private String  checkedBy ;

  private String principal;
  
  private String directorBOEE ;
  
  private List<String> pnr ;

    public String getUniversityLogo() {
        return universityLogo;
    }

    public void setUniversityLogo(String universityLogo) {
        this.universityLogo = universityLogo;
    }

    public String getCollegeLogo() {
        return collegeLogo;
    }

    public void setCollegeLogo(String collegeLogo) {
        this.collegeLogo = collegeLogo;
    }

    public String getUniversity() {
        return university;
    }

    public void setUniversity(String university) {
        this.university = university;
    }

    public String getCollegeName() {
        return collegeName;
    }

    public void setCollegeName(String collegeName) {
        this.collegeName = collegeName;
    }

    public String getCollegeAddress() {
        return collegeAddress;
    }

    public void setCollegeAddress(String collegeAddress) {
        this.collegeAddress = collegeAddress;
    }

    public String getPlace() {
        return place;
    }

    public void setPlace(String place) {
        this.place = place;
    }

    public String getDate() {
        return date;
    }

    public void setDate(String date) {
        this.date = date;
    }

    public String getExamAppearYear() {
        return examAppearYear;
    }

    public void setExamAppearYear(String examAppearYear) {
        this.examAppearYear = examAppearYear;
    }

    public String getSealUniversity() {
        return sealUniversity;
    }

    public void setSealUniversity(String sealUniversity) {
        this.sealUniversity = sealUniversity;
    }

    public String getCheckedBy() {
        return checkedBy;
    }

    public void setCheckedBy(String checkedBy) {
        this.checkedBy = checkedBy;
    }

    public String getPrincipal() {
        return principal;
    }

    public void setPrincipal(String principal) {
        this.principal = principal;
    }

    public String getDirectorBOEE() {
        return directorBOEE;
    }

    public void setDirectorBOEE(String directorBOEE) {
        this.directorBOEE = directorBOEE;
    }

    public List<String> getPnr() {
        return pnr;
    }

    public void setPnr(List<String> pnr) {
        this.pnr = pnr;
    }

    @Override
    public String toString() {
        return "Marksheet{" + "universityLogo=" + universityLogo + ", collegeLogo=" + collegeLogo + ", university=" + university + ", collegeName=" + collegeName + ", collegeAddress=" + collegeAddress + ", place=" + place + ", date=" + date + ", examAppearYear=" + examAppearYear + ", sealUniversity=" + sealUniversity + ", checkedBy=" + checkedBy + ", principal=" + principal + ", directorBOEE=" + directorBOEE + '}';
    }

   
  
}
