
package com.example.CareerConnect.Controller;

import com.example.CareerConnect.DTO.ApplyJobRequestDTO;
import com.example.CareerConnect.DTO.JobApplicationResponseDTO;
import com.example.CareerConnect.DTO.UpdateApplicationStatusDTO;
import com.example.CareerConnect.Service.JobApplicationService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/applications")
public class JobApplicationController {

    private final JobApplicationService applicationService;

    public JobApplicationController(
            JobApplicationService applicationService) {
        this.applicationService = applicationService;
    }

    @PostMapping("/apply/{jobId}")
    public ResponseEntity<JobApplicationResponseDTO> applyForJob(
            @AuthenticationPrincipal String email,
            @PathVariable Long jobId,
            @Valid @RequestBody ApplyJobRequestDTO request) {

        JobApplicationResponseDTO response =
                applicationService.applyForJob(email, jobId, request);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("/my-applications")
    public ResponseEntity<List<JobApplicationResponseDTO>> getMyApplications(
            @AuthenticationPrincipal String email) {

        return ResponseEntity.ok(
                applicationService.getMyApplications(email));
    }

    @GetMapping("/recruiter-applications")
    public ResponseEntity<List<JobApplicationResponseDTO>>
    getRecruiterApplications(
            @AuthenticationPrincipal String email) {

        return ResponseEntity.ok(
                applicationService.getApplicationsForRecruiter(email));
    }

    @PatchMapping("/{applicationId}/status")
    public ResponseEntity<JobApplicationResponseDTO> updateStatus(
            @AuthenticationPrincipal String email,
            @PathVariable Long applicationId,
            @Valid @RequestBody UpdateApplicationStatusDTO request) {

        return ResponseEntity.ok(
                applicationService.updateApplicationStatus(
                        email, applicationId, request.getStatus()));
    }
}
