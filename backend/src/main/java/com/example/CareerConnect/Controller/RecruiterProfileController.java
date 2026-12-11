
package com.example.CareerConnect.Controller;

import com.example.CareerConnect.Entity.RecruiterProfile;
import com.example.CareerConnect.Service.RecruiterProfileService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/recruiters")
public class RecruiterProfileController {

    private final RecruiterProfileService profileService;

    public RecruiterProfileController(
            RecruiterProfileService profileService) {
        this.profileService = profileService;
    }

    @PostMapping("/profile")
    public ResponseEntity<?> createProfile(
            @AuthenticationPrincipal String email,
            @RequestBody RecruiterProfile profile) {

        RecruiterProfile savedProfile =
                profileService.createProfile(email, profile);

        Map<String, Object> response = Map.of(
                "id", savedProfile.getId(),
                "email", savedProfile.getUser().getEmail(),
                "companyName", savedProfile.getCompanyName(),
                "designation", savedProfile.getDesignation(),
                "companyWebsite", savedProfile.getCompanyWebsite()
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("/profile/exists")
    public ResponseEntity<Map<String, Boolean>> checkProfileExists(
            @AuthenticationPrincipal String email) {

        boolean exists = profileService.profileExists(email);

        return ResponseEntity.ok(Map.of("exists", exists));
    }
}
