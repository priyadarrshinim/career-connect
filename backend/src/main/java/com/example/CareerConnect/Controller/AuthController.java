
package com.example.CareerConnect.Controller;

import com.example.CareerConnect.DTO.LoginRequestDTO;
import com.example.CareerConnect.DTO.RegistrationRequestDTO;
import com.example.CareerConnect.Entity.User;
import com.example.CareerConnect.Security.JwtService;
import com.example.CareerConnect.Service.AuthService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;
    private final JwtService jwtService;

    public AuthController(AuthService authService, JwtService jwtService) {
        this.authService = authService;
        this.jwtService = jwtService;
    }

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(
            @Valid @RequestBody RegistrationRequestDTO request) {

        User user = authService.registerUser(request);

        Map<String, Object> response = Map.of(
                "id", user.getId(),
                "name", user.getName(),
                "email", user.getEmail(),
                "role", user.getRole()
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }


    @PostMapping("/login")
    public ResponseEntity<?> loginUser(
            @Valid @RequestBody LoginRequestDTO request) {

        User user = authService.loginUser(request);

        String token = jwtService.generateToken(user.getEmail());

        Map<String, Object> response = Map.of(
                "id", user.getId(),
                "name", user.getName(),
                "email", user.getEmail(),
                "role", user.getRole(),
                "token", token
        );

        return ResponseEntity.ok(response);
    }





}
