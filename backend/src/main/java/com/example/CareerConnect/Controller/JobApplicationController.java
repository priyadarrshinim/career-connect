package com.example.CareerConnect.Controller;

import com.example.CareerConnect.Entity.JobApplication;
import com.example.CareerConnect.Service.JobApplicationService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/careerconnect")
public class JobApplicationController {
    private final JobApplicationService jobApplicationService;
    public JobApplicationController(JobApplicationService jobApplicationService) {
        this.jobApplicationService = jobApplicationService;
    }

    @GetMapping
    public ResponseEntity<List<JobApplication>> getJobApplications() {
        return ResponseEntity.ok(jobApplicationService.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<JobApplication> findAllByCareerId(@PathVariable Long id) {
        return ResponseEntity.ok(jobApplicationService.findAllByCareerId(id));
    }

    @PostMapping
    public ResponseEntity<JobApplication> createJobApplication(@RequestBody JobApplication jobApplication) {
        return ResponseEntity.status(HttpStatus.CREATED).body(jobApplicationService.createJobApplication(jobApplication));
    }

    @PutMapping("/{id}")
    public ResponseEntity<JobApplication> updateJobApplication(@PathVariable long id, @RequestBody JobApplication jobApplication) {
        return ResponseEntity.ok(jobApplicationService.updateJobApplication(id,jobApplication));
    }

    @PatchMapping("/{id}")
    public ResponseEntity<JobApplication> partialupdateJobApplication(@PathVariable long id,@RequestBody JobApplication jobApplication) {
        return ResponseEntity.ok(jobApplicationService.partialUpdateJobApplication(id,jobApplication));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<JobApplication> deleteJobApplication(@PathVariable long id) {

        jobApplicationService.deleteJobApplication(id);
        return ResponseEntity.noContent().build();
    }

}
