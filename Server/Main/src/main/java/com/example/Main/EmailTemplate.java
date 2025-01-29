

package com.example.Main;


import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Component;

@Component
public class EmailTemplate {
    
    private final JavaMailSender javaMailSender ;

    public EmailTemplate(JavaMailSender javaMailSender) {
        this.javaMailSender = javaMailSender;
    }
    
    
    
    public void sendOTP(String email , String otp){
        SimpleMailMessage simpleMailMessage = new SimpleMailMessage();
        simpleMailMessage.setTo(email);
        simpleMailMessage.setSubject("OTP Verfication");
        simpleMailMessage.setText("Your OTP is "+ otp);
        
        javaMailSender.send(simpleMailMessage);
    }
    
}