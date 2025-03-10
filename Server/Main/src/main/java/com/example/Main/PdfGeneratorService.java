package com.example.Main;

import com.example.Main.Model.Student;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.List;

import org.springframework.stereotype.Service;

import com.example.Main.Model.StudentMarks;
import com.itextpdf.io.image.ImageDataFactory;
import com.itextpdf.kernel.colors.DeviceRgb;
import com.itextpdf.kernel.geom.PageSize;
import com.itextpdf.kernel.pdf.PdfDocument;
import com.itextpdf.kernel.pdf.PdfReader;
import com.itextpdf.kernel.pdf.PdfWriter;
import com.itextpdf.kernel.pdf.canvas.PdfCanvas;
import com.itextpdf.kernel.utils.PdfMerger;
import com.itextpdf.layout.Document;
import com.itextpdf.layout.borders.Border;
import com.itextpdf.layout.element.Cell;
import com.itextpdf.layout.element.Image;
import com.itextpdf.layout.element.Paragraph;
import com.itextpdf.layout.element.Table;
import com.itextpdf.layout.element.Text;
import com.itextpdf.layout.properties.TextAlignment;
import com.itextpdf.layout.properties.UnitValue;
import java.io.File;
import java.io.FileOutputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import org.springframework.beans.factory.annotation.Autowired;

@Service
public class PdfGeneratorService {
    
      @Autowired
      private static Calculate calculate ;

  public String generateMarksheetPdf(Student student,String sem, String University , String College , String Address ,String display, String place , String date ,
          byte[] universityBytes , byte[] collegeBytes , byte[] collegeSeal , byte[] checkedBy , byte [] principal , byte[] BOEE ) throws IOException {

      
    // Step 1: Get the student image using the @GetMapping API
    String imageUrl = "http://localhost:8090/api/student/" + student.getPnr() + "/image"; // API URL
    byte[] imageBytes = fetchImageFromAPI(imageUrl);

    // Step 2: Create the Output Stream for the PDF document
    ByteArrayOutputStream outputStream = new ByteArrayOutputStream();
    PdfWriter writer = new PdfWriter(outputStream);
    PdfDocument pdf = new PdfDocument(writer);
    
    pdf.setDefaultPageSize(PageSize.A3.rotate());
    Document document = new Document(pdf);

    // Add a gold border to the PDF page (entire margin)
     pdf.addNewPage();  
     addGoldBorderToPage(pdf);
        

    

    Table mainTable = new Table(4);
    mainTable.setWidth(UnitValue.createPercentValue(100));
    mainTable.setBorder(Border.NO_BORDER);

       Image university = new Image(ImageDataFactory.create(universityBytes));
        university.setWidth(90f);
        university.setHeight(80f);
        mainTable.addCell(new Cell().add(university).setBorder(Border.NO_BORDER)); 
           Image college = new Image(ImageDataFactory.create(collegeBytes));
        college.setWidth(80f);
        college.setHeight(80f);
        mainTable.addCell(new Cell().add(college).setBorder(Border.NO_BORDER)); 
        
   
    mainTable.addCell(new Cell().add(new Paragraph(University).setBold().setFontSize(16).setTextAlignment(TextAlignment.CENTER))
            .add(new Paragraph(College).setBold().setFontSize(14).setTextAlignment(TextAlignment.CENTER))
            .add(new Paragraph(Address).setBold().setFontSize(10).setTextAlignment(TextAlignment.CENTER)).setBorder(Border.NO_BORDER));
    if (imageBytes != null) {
        Image image = new Image(ImageDataFactory.create(imageBytes));
        image.setWidth(80f);
        image.setHeight(80f);
        mainTable.addCell(new Cell().add(image).setBorder(Border.NO_BORDER).setTextAlignment(TextAlignment.RIGHT)); // Add the image in the second column
    } else {
        System.out.println("Image not found or not retrievable for PNR: " + student.getPnr());
        mainTable.addCell(new Cell().add(new Paragraph("No Image Available")));
    }

    // Add main table to the document
    document.add(mainTable);
    document.add(new Paragraph().setHeight(20f)); // 20f is the height of the space
        
    Table studentTable = new Table(4);
    studentTable.setWidth(UnitValue.createPercentValue(100));

    studentTable.addCell(new Cell(1,2).add(new Paragraph()
            .add(new Text("PROGRAMME : ").setBold())
            .add(new Text(student.getCourse().getName()).setBold())));
    
    studentTable.addCell(new Cell().add(new Paragraph()
        .add(new Text("SEMESTER : ").setBold())  // Key in bold
        .add(new Text(sem).setBold()))).setTextAlignment(TextAlignment.CENTER);             // Value in normal text
    
    studentTable.addCell(new Cell().add(new Paragraph()
        .add(new Text("Year of Examination: ").setBold())  // Key in bold
        .add(new Text(display).setBold()))).setTextAlignment(TextAlignment.CENTER);  // Value in normal text

    studentTable.addCell(new Cell().add(new Paragraph("PNR").setBold().setTextAlignment(TextAlignment.CENTER)));  // Key in bold
    
    studentTable.addCell(new Cell().add(new Paragraph("Examination Seat No.").setBold().setTextAlignment(TextAlignment.CENTER)));
   
    studentTable.addCell(new Cell().add(new Paragraph("Name of the Student").setBold().setTextAlignment(TextAlignment.CENTER)));
   
    studentTable.addCell(new Cell().add(new Paragraph("ABC Number").setBold().setTextAlignment(TextAlignment.CENTER)));
    
    studentTable.addCell(new Cell().add(new Paragraph(student.getPnr()).setTextAlignment(TextAlignment.CENTER)));
    
    studentTable.addCell(new Cell().add(new Paragraph(student.getSeatNo()).setTextAlignment(TextAlignment.CENTER)));
    
    studentTable.addCell(new Cell().add(new Paragraph(student.getName()).setTextAlignment(TextAlignment.CENTER)));
   
    studentTable.addCell(new Cell().add(new Paragraph("-").setTextAlignment(TextAlignment.CENTER)));
      
     document.add(studentTable);
     document.add(new Paragraph().setHeight(20f)); // 20f is the height of the space

    // Step 5: Add Student Marks Table (Same as before)
    Table marksTable = new Table(17); // Number of columns based on fields you want to display
    marksTable.setWidth(UnitValue.createPercentValue(100));
   

    // Adding header row for better visibility
    marksTable.addCell(new Cell(2,1).add(new Paragraph("Subject code").setBold().setTextAlignment(TextAlignment.CENTER)));
    marksTable.addCell(new Cell(2,1).add(new Paragraph("Subject Name").setBold().setTextAlignment(TextAlignment.CENTER)));
    marksTable.addCell(new Cell(2,1).add(new Paragraph("Applied in MM/YY").setBold().setTextAlignment(TextAlignment.CENTER)));
    marksTable.addCell(new Cell(1,3).add(new Paragraph("Internal Examination").setBold().setTextAlignment(TextAlignment.CENTER)));
    marksTable.addCell(new Cell(1,3).add(new Paragraph("Semester End Examination").setBold().setTextAlignment(TextAlignment.CENTER)));
    marksTable.addCell(new Cell(1,3).add(new Paragraph("Total Marks").setBold().setTextAlignment(TextAlignment.CENTER)));
    marksTable.addCell(new Cell(2,1).add(new Paragraph("Grade").setBold().setTextAlignment(TextAlignment.CENTER)));
    marksTable.addCell(new Cell(2,1).add(new Paragraph("Grade Point (G)").setBold().setTextAlignment(TextAlignment.CENTER)));
    marksTable.addCell(new Cell(2,1).add(new Paragraph("Total Credit (C)").setBold().setTextAlignment(TextAlignment.CENTER)));
    marksTable.addCell(new Cell(2,1).add(new Paragraph("CG = C*G").setBold().setTextAlignment(TextAlignment.CENTER)));
    marksTable.addCell(new Cell(2,1).add(new Paragraph("SGPI = ΣCG/ΣC").setBold().setTextAlignment(TextAlignment.CENTER)));
    
    marksTable.addCell(new Cell().add(new Paragraph("Max\nMarks").setBold().setTextAlignment(TextAlignment.CENTER)));
    marksTable.addCell(new Cell().add(new Paragraph("Min\nMarks").setBold().setTextAlignment(TextAlignment.CENTER)));
    marksTable.addCell(new Cell().add(new Paragraph("Marks\nObtained").setBold().setTextAlignment(TextAlignment.CENTER)));
    
    marksTable.addCell(new Cell().add(new Paragraph("Max Marks").setBold().setTextAlignment(TextAlignment.CENTER)));
    marksTable.addCell(new Cell().add(new Paragraph("Min Marks").setBold().setTextAlignment(TextAlignment.CENTER)));
    marksTable.addCell(new Cell().add(new Paragraph("Marks Obtained").setBold().setTextAlignment(TextAlignment.CENTER)));
    
    marksTable.addCell(new Cell().add(new Paragraph("Max\nMarks").setBold().setTextAlignment(TextAlignment.CENTER)));
    marksTable.addCell(new Cell().add(new Paragraph("Min\nMarks").setBold().setTextAlignment(TextAlignment.CENTER)));
    marksTable.addCell(new Cell().add(new Paragraph("Marks\nObtained").setBold().setTextAlignment(TextAlignment.CENTER)));
    
    int sgpi = 1 ;
    int size = 0 ;
    for(StudentMarks sm : student.getMarks()){
        if(sm.getSemester().equals(sem)){
            size++;
        }
    }
    // Iterate through StudentMarks and add data in one row
    for (StudentMarks smRecord : student.getMarks()) {
        if(smRecord.getSemester().equals(sem)){
        marksTable.addCell(new Cell().add(new Paragraph(smRecord.getSubjectCode())));
        marksTable.addCell(new Cell().add(new Paragraph(smRecord.getSubject())));
        marksTable.addCell(new Cell().add(new Paragraph(smRecord.getApplied() != null ? smRecord.getApplied() : "")));
        marksTable.addCell(new Cell().add(new Paragraph(smRecord.getMax_practical().equals("0") ? smRecord.getMax_internal() : smRecord.getMax_practical())));
        marksTable.addCell(new Cell().add(new Paragraph(smRecord.getMax_practical().equals("0") ? smRecord.getMin_internal() : smRecord.getMin_practical())));
        marksTable.addCell(new Cell().add(new Paragraph(smRecord.getMax_practical().equals("0") ? smRecord.getInternal() : smRecord.getPractical())));
        marksTable.addCell(new Cell().add(new Paragraph(smRecord.getMax_theory().equals("0") ? "-" : smRecord.getMax_theory())));
        marksTable.addCell(new Cell().add(new Paragraph(smRecord.getMax_theory().equals("0") ? "-" : smRecord.getMin_theory())));
        marksTable.addCell(new Cell().add(new Paragraph(smRecord.getMax_theory().equals("0") ? "-" : smRecord.getTheory())));
        marksTable.addCell(new Cell().add(new Paragraph(smRecord.getMax_practical().equals("0") ? smRecord.getMax_total() : smRecord.getMax_practical())));
        marksTable.addCell(new Cell().add(new Paragraph(smRecord.getMax_practical().equals("0") ? smRecord.getMin_total() : smRecord.getMin_practical())));
        marksTable.addCell(new Cell().add(new Paragraph(smRecord.getMax_practical().equals("0") ? smRecord.getTotal() : smRecord.getPractical())));
        marksTable.addCell(new Cell().add(new Paragraph(smRecord.getGrade())));
        marksTable.addCell(new Cell().add(new Paragraph(smRecord.getGradePoints())));
        marksTable.addCell(new Cell().add(new Paragraph(smRecord.getCredit())));
        marksTable.addCell(new Cell().add(new Paragraph(smRecord.getCg())));
        if(sgpi == 1){
        marksTable.addCell(new Cell(size,1).add(new Paragraph(student.getSGPI().get(sem))));
        sgpi++;
            }
        
        
        }
      
    }
    marksTable.addCell(new Cell(1,3).add(new Paragraph("Remarks : ").setBold()
            .add(new Paragraph((!student.getResult().get(sem).equals("F") ? "SUCCESSFUL" : "-")).setBold())));
    marksTable.addCell(new Cell(1,6).add(new Paragraph("Grade : ").setBold()
            .add(new Paragraph(student.getResult().get(sem)).setBold())));
    marksTable.addCell(new Cell(1,3).add(new Paragraph("Total : ").setBold()
     .add(new Paragraph(student.getGrandObtained().get(sem) + "/" + student.getGrandTotal().get(sem)).setBold())));
    marksTable.addCell(new Cell(1,2).add(new Paragraph("")));
    marksTable.addCell(new Cell().add(new Paragraph("ΣC = ").setBold()
        .add(new Paragraph(student.getCreditPoints().get(sem)).setBold()))) ;
    marksTable.addCell(new Cell().add(new Paragraph("ΣCG = ").setBold()
        .add(new Paragraph(student.getCG().get(sem)).setBold()))) ;
    marksTable.addCell(new Cell().add(new Paragraph("SGPI = ").setBold()
        .add(new Paragraph(student.getSGPI().get(sem)).setBold()))) ;
    
    // Add marks table to the document
    document.add(marksTable);
 document.add(new Paragraph().setHeight(15f)); // 20f is the height of the space
    // Step 6: Adding SGPI & Grade (same as before)
    Table resultTable = new Table(7);
    resultTable.setWidth(UnitValue.createPercentValue(100));
    resultTable.addCell(new Cell().add(new Paragraph("SEM I : Credits Earned =  " + (student.getCreditPoints().get("Semester 1") != null ? student.getCreditPoints().get("Semester 1") : "-")).setBold())).setBorder(Border.NO_BORDER);
    resultTable.addCell(new Cell().add(new Paragraph("SGPI = "+ (student.getSGPI().get("Semester 1") != null ? student.getSGPI().get("Semester 1"): "-" )))).setBorder(Border.NO_BORDER);
    
    resultTable.addCell(new Cell().add(new Paragraph("SEM III : Credits Earned =  " + (student.getCreditPoints().get("Semester 3") != null ? student.getCreditPoints().get("Semester 3") : "-")).setBold().setBorderRight(Border.NO_BORDER)));
    resultTable.addCell(new Cell().add(new Paragraph("SGPI = "+ (student.getSGPI().get("Semester 3") != null ? student.getSGPI().get("Semester 3"): "-" )).setBorderLeft(Border.NO_BORDER)));
    
    resultTable.addCell(new Cell().add(new Paragraph("SEM V : Credits Earned =  " + (student.getCreditPoints().get("Semester 5") != null ? student.getCreditPoints().get("Semester 5") : "-")).setBold().setBorderRight(Border.NO_BORDER)));
    resultTable.addCell(new Cell().add(new Paragraph("SGPI = "+(student.getSGPI().get("Semester 5") != null ? student.getSGPI().get("Semester 5"): "-" )).setBorderLeft(Border.NO_BORDER)));
    
        resultTable.addCell(new Cell().add(new Paragraph("CGPA = " + check_cgpa(student)).setBold()));
        
    
    resultTable.addCell(new Cell().add(new Paragraph("SEM II : Credits Earned =  " + (student.getCreditPoints().get("Semester 2") != null ? student.getCreditPoints().get("Semester 2") : "-")).setBold().setBorderRight(Border.NO_BORDER)));
    resultTable.addCell(new Cell().add(new Paragraph("SGPI = "+ (student.getSGPI().get("Semester 2") != null ? student.getSGPI().get("Semester 2"): "-" )).setBorderLeft(Border.NO_BORDER)));
     resultTable.addCell(new Cell().add(new Paragraph("SEM IV : Credits Earned =  " + (student.getCreditPoints().get("Semester 4") != null ? student.getCreditPoints().get("Semester 4") : "-")).setBold().setBorderRight(Border.NO_BORDER)));
    resultTable.addCell(new Cell().add(new Paragraph("SGPI = "+ (student.getSGPI().get("Semester 4") != null ? student.getSGPI().get("Semester 4"): "-" )).setBorderLeft(Border.NO_BORDER)));
     resultTable.addCell(new Cell().add(new Paragraph("SEM VI : Credits Earned =  " + (student.getCreditPoints().get("Semester 6") != null ? student.getCreditPoints().get("Semester 6") : "-")).setBold().setBorderRight(Border.NO_BORDER)));
    resultTable.addCell(new Cell().add(new Paragraph("SGPI = "+ (student.getSGPI().get("Semester 6") != null ? student.getSGPI().get("Semester 6"): "-" )).setBorderLeft(Border.NO_BORDER)));
    
    resultTable.addCell(new Cell().add(new Paragraph(" Final Grade: " +  finalGrade(check_cgpa(student))).setBold()));

    document.add(resultTable);
     document.add(new Paragraph().setHeight(20f)); // 20f is the height of the space
    
    Table last = new Table(5);
     last.setWidth(UnitValue.createPercentValue(100)).setBorder(Border.NO_BORDER);
     
     last.addCell(new Cell().add(new Paragraph("")).setBorder(Border.NO_BORDER));
     
     Image seal = new Image(ImageDataFactory.create(collegeSeal));
        seal.setWidth(90f);
        seal.setHeight(60f);
        last.addCell(new Cell().add(seal).setBorder(Border.NO_BORDER).setTextAlignment(TextAlignment.CENTER)); 
     
     Image  checked_by = new Image(ImageDataFactory.create(checkedBy));
        checked_by.setWidth(90f);
        checked_by.setHeight(60f);
        last.addCell(new Cell().add(checked_by).setBorder(Border.NO_BORDER).setTextAlignment(TextAlignment.CENTER)); 
        
         Image Principal = new Image(ImageDataFactory.create(principal));
        Principal.setWidth(90f);
        Principal.setHeight(60f);
        last.addCell(new Cell().add(Principal).setBorder(Border.NO_BORDER).setTextAlignment(TextAlignment.CENTER)); 
        
        Image Board = new Image(ImageDataFactory.create(BOEE));
        Board.setWidth(90f);
        Board.setHeight(60f);
        last.addCell(new Cell().add(Board).setBorder(Border.NO_BORDER).setTextAlignment(TextAlignment.CENTER)); 
       
        
         last.addCell(new Cell().add(new Paragraph("Place : "+ place).setTextAlignment(TextAlignment.LEFT).setBorder(Border.NO_BORDER))
     .add(new Paragraph("Date : "+ date).setTextAlignment(TextAlignment.LEFT)).setBorder(Border.NO_BORDER));
         
         last.addCell(new Cell().add(new Paragraph("Collge Seal").setBold().setTextAlignment(TextAlignment.CENTER)).setBorder(Border.NO_BORDER));
         last.addCell(new Cell().add(new Paragraph("Checked By").setBold().setTextAlignment(TextAlignment.CENTER)).setBorder(Border.NO_BORDER));
         last.addCell(new Cell().add(new Paragraph("Principal/Director/Dean").setBold().setTextAlignment(TextAlignment.CENTER)).setBorder(Border.NO_BORDER));
         last.addCell(new Cell().add(new Paragraph("Director BOEE").setBold().setTextAlignment(TextAlignment.CENTER)).setBorder(Border.NO_BORDER));
     
         last.addCell(new Cell(1,5).add(new Paragraph("F: Head of Failure, - : Not Applicable, @ : O.2020/04/(e),O.2020/04/(f),O.2020/04/(d), * : O.2020/04/(g),  ")).setBorder(Border.NO_BORDER));
         
          document.add(last);
    document.close();
    
     String uploadDirectory = "D:/studentMarksheet/";

            // Create Path object using Paths.get() from uploadDirectory String
            Path path =  Paths.get(uploadDirectory);

            // Ensure the directory exists, create it if not
            if (!Files.exists(path)) {
                Files.createDirectories(path);
            }

    // Step 4: Define the full path for the PDF file
    String filePath = uploadDirectory + student.getCourse().getName() +"_"+student.getPnr() + "_ " + sem + ".pdf"; // Dynamic file name based on student PNR and semester
    System.out.println("Saving PDF to: " + filePath);

    // Step 5: Write the PDF to the specified path
    try (FileOutputStream fileOutputStream = new FileOutputStream(new File(filePath))) {
        fileOutputStream.write(outputStream.toByteArray()); // Write the byte array to the file
        System.out.println("PDF saved successfully to " + filePath);
    } catch (IOException e) {
        e.printStackTrace(); // Log error details
        throw new IOException("Failed to save the PDF to the specified location", e);
    }

    return filePath;
}

   // Fetch the image from the provided URL using HttpURLConnection
    private byte[] fetchImageFromAPI(String imageUrl) {
        try {
            // Open connection to the API URL
            URL url = new URL(imageUrl);
            HttpURLConnection connection = (HttpURLConnection) url.openConnection();

            // Set request method to GET and add the Authorization header
            connection.setRequestMethod("GET");
            connection.setConnectTimeout(5000); // Set a timeout if the server is slow
            connection.setReadTimeout(5000); // Timeout for reading the response

            // Check if the connection is successful (HTTP 200)
            if (connection.getResponseCode() == HttpURLConnection.HTTP_OK) {
                // Read the image from the input stream
                InputStream inputStream = connection.getInputStream();
                ByteArrayOutputStream outputStream = new ByteArrayOutputStream();
                System.out.println("Image Success");
                byte[] buffer = new byte[1024];
                int bytesRead;
                while ((bytesRead = inputStream.read(buffer)) != -1) {
                    outputStream.write(buffer, 0, bytesRead);
                }

                // Return the image bytes
                return outputStream.toByteArray();
            }
        } catch (Exception e) {
            e.printStackTrace();
            // Log error and return null if the image cannot be fetched
        }
        return null;
    }
    
     private void addGoldBorderToPage(PdfDocument pdf) {
        // Define the gold color
        DeviceRgb gold = new DeviceRgb(255, 215, 0);

        // Create a PdfCanvas on the first page to draw the gold border
        PdfCanvas canvas = new PdfCanvas(pdf.getFirstPage());
         canvas.setFillColor(gold);
        // Set the line width and stroke color
        canvas.setLineWidth(5)
                .setStrokeColor(gold);

        // Draw a rectangle around the page (page size minus a small margin)
        canvas.rectangle(10, 10, pdf.getDefaultPageSize().getWidth() - 20 , pdf.getDefaultPageSize().getHeight() -20);
      
        // Apply the stroke (draw the border)
        canvas.stroke();
        canvas.setStrokeColor(DeviceRgb.BLACK); 
        canvas.setFillColor(DeviceRgb.BLACK); 
        
     
    }

     private static String check_cgpa(Student student){
         String sem1 = student.getResult().get("Semester 1");
         String sem2 = student.getResult().get("Semester 2");
         String sem3 = student.getResult().get("III");
         String sem4 = student.getResult().get("IV");
         String sem5 = student.getResult().get("V");
         String sem6 = student.getResult().get("VI");
         if (sem1 != null && sem2 != null && sem3 != null && sem4 != null && sem5 != null && sem6 != null) {
        try {
            Double sum = Double.parseDouble(sem1) + Double.parseDouble(sem2) + Double.parseDouble(sem3) 
                       + Double.parseDouble(sem4) + Double.parseDouble(sem5) + Double.parseDouble(sem6);
            Double avg = sum / 6;
            return String.valueOf(avg);
        } catch (NumberFormatException e) {
            return "-";  // Return "-" if there's a number format issue
        }
         }
         return "-";
     }
     
     private static String finalGrade(String a){
         if(a != "-"){
             return calculate.assignGrade(a);
         }
         return "";
         
     }

    public void mergePdfs(List<String> fileUrl, String outputPdfPath) throws IOException {
        
          PdfWriter writer = new PdfWriter(outputPdfPath);
        // Create a PdfDocument object
        PdfDocument pdf = new PdfDocument(writer);
        // Create a document object
        Document document = new Document(pdf);

        PdfMerger merger = new PdfMerger(pdf);

        // Loop through each file and merge them
        for (String pdfPath : fileUrl) {
            PdfDocument toMerge = new PdfDocument(new PdfReader(pdfPath));
            merger.merge(toMerge, 1, toMerge.getNumberOfPages());
            toMerge.close();
        }

        // Close the document
        document.close();  
 }

}