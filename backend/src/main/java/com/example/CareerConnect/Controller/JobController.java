
package com.example.CareerConnect.Controller;

import com.example.CareerConnect.DTO.JobRequestDTO;
import com.example.CareerConnect.DTO.JobResponseDTO;
import com.example.CareerConnect.Service.JobService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/jobs")
public class JobController {

    private final JobService jobService;

    public JobController(JobService jobService) {
        this.jobService = jobService;
    }

    @PostMapping
    public ResponseEntity<JobResponseDTO> createJob(
            @AuthenticationPrincipal String email,
            @Valid @RequestBody JobRequestDTO request) {

        JobResponseDTO response = jobService.createJob(email, request);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("/my-jobs")
    public ResponseEntity<List<JobResponseDTO>> getMyJobs(
            @AuthenticationPrincipal String email) {

        List<JobResponseDTO> jobs = jobService.getRecruiterJobs(email);

        return ResponseEntity.ok(jobs);
    }

    @GetMapping
    public ResponseEntity<List<JobResponseDTO>> getAllOpenJobs() {

        List<JobResponseDTO> jobs = jobService.getAllOpenJobs();

        return ResponseEntity.ok(jobs);
    }
}
