
package com.example.CareerConnect.Controller;

import com.example.CareerConnect.Entity.CandidateProfile;
import com.example.CareerConnect.Service.CandidateProfileService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/candidates")
public class CandidateProfileController {

    private final CandidateProfileService profileService;

    public CandidateProfileController(
            CandidateProfileService profileService) {
        this.profileService = profileService;
    }

    @PostMapping("/profile")
    public ResponseEntity<?> createProfile(
            @AuthenticationPrincipal String email,
            @RequestBody CandidateProfile profile) {

        CandidateProfile savedProfile =
                profileService.createProfile(email, profile);
        Map<String, Object> response = Map.of(
                "id", savedProfile.getId(),
                "email", savedProfile.getUser().getEmail(),
                "phoneNumber", savedProfile.getPhoneNumber(),
                "location", savedProfile.getLocation(),
                "skills", savedProfile.getSkills(),
                "yearsOfExperience", savedProfile.getYearsOfExperience(),
                "resumeUrl", savedProfile.getResumeUrl()
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(response);

    }

    @GetMapping("/profile/exists")
    public ResponseEntity<Map<String, Boolean>> checkProfileExists(
            @AuthenticationPrincipal String email) {

        System.out.println("PROFILE EXISTS API HIT. Email: " + email);

        boolean exists = profileService.profileExists(email);

        return ResponseEntity.ok(
                Map.of("exists", exists)
        );
    }
}
