
package com.example.Main.Model;

import java.util.List;


public class Marksheet {
    
  private String universityLogo ;  
  
  private String collegeLogo ;
  
  private String university ;
  
  private String college ;
  
  private String collegeAddress ;
  
  private String place ;
  
  private String date ;
  
  private String currentYear ;
  
  private String sealUniversity ;
  
  private String  checkedBy ;

  private String principal;
  
  private String directorBOEE ;
  
  private List<String> pnr ;

    public List<String> getPnr() {
        return pnr;
    }

    public void setPnr(List<String> pnr) {
        this.pnr = pnr;
    }
  
  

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

    public String getCollege() {
        return college;
    }

    public void setCollege(String college) {
        this.college = college;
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

    public String getCurrentYear() {
        return currentYear;
    }

    public void setCurrentYear(String currentYear) {
        this.currentYear = currentYear;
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

    @Override
    public String toString() {
        return "Marksheet{" + "universityLogo=" + universityLogo + ", collegeLogo=" + collegeLogo + ", university=" + university + ", college=" + college + ", collegeAddress=" + collegeAddress + ", place=" + place + ", date=" + date + ", currentYear=" + currentYear + ", sealUniversity=" + sealUniversity + ", checkedBy=" + checkedBy + ", principal=" + principal + ", directorBOEE=" + directorBOEE + '}';
    }
  
  
  
}
