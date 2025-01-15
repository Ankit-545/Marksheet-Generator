
package com.example.Main.Services;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

@Service
public interface JWTService {
 
    public String generateToken(String email , String role);

    public String extractUsername(String token);

    public boolean validateToken(String token, UserDetails userDetails);


    
}
