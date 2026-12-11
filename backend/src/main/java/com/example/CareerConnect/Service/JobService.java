
package com.example.CareerConnect.Service;

import com.example.CareerConnect.DTO.JobRequestDTO;
import com.example.CareerConnect.DTO.JobResponseDTO;
import com.example.CareerConnect.Entity.Job;
import com.example.CareerConnect.Entity.RecruiterProfile;
import com.example.CareerConnect.Entity.Role;
import com.example.CareerConnect.Entity.User;
import com.example.CareerConnect.Repository.JobRepository;
import com.example.CareerConnect.Repository.RecruiterProfileRepository;
import com.example.CareerConnect.Repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class JobService {

    private final JobRepository jobRepository;
    private final UserRepository userRepository;
    private final RecruiterProfileRepository recruiterProfileRepository;

    public JobService(
            JobRepository jobRepository,
            UserRepository userRepository,
            RecruiterProfileRepository recruiterProfileRepository) {
        this.jobRepository = jobRepository;
        this.userRepository = userRepository;
        this.recruiterProfileRepository = recruiterProfileRepository;
    }

    @Transactional
    public JobResponseDTO createJob(String email, JobRequestDTO request) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        if (user.getRole() != Role.RECRUITER) {
            throw new IllegalArgumentException(
                    "Only recruiters can post jobs");
        }

        RecruiterProfile recruiter = recruiterProfileRepository
                .findByUserId(user.getId())
                .orElseThrow(() -> new IllegalArgumentException(
                        "Recruiter profile not found"));

        if (request.getMinSalary() != null &&
                request.getMaxSalary() != null &&
                request.getMinSalary() > request.getMaxSalary()) {
            throw new IllegalArgumentException(
                    "Minimum salary cannot exceed maximum salary");
        }

        Job job = new Job();
        job.setTitle(request.getTitle());
        job.setDescription(request.getDescription());
        job.setRequiredSkills(request.getRequiredSkills());
        job.setLocation(request.getLocation());
        job.setEmploymentType(request.getEmploymentType());
        job.setMinSalary(request.getMinSalary());
        job.setMaxSalary(request.getMaxSalary());
        job.setApplicationDeadline(request.getApplicationDeadline());
        job.setRecruiter(recruiter);
        job.setStatus("OPEN");

        Job savedJob = jobRepository.save(job);

        return convertToResponse(savedJob);
    }

    @Transactional(readOnly = true)
    public List<JobResponseDTO> getRecruiterJobs(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        if (user.getRole() != Role.RECRUITER) {
            throw new IllegalArgumentException(
                    "Only recruiters can post jobs");
        }

        RecruiterProfile recruiter = recruiterProfileRepository
                .findByUserId(user.getId())
                .orElseThrow(() -> new IllegalArgumentException(
                        "Recruiter profile not found"));

        return jobRepository.findByRecruiter(recruiter)
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    private JobResponseDTO convertToResponse(Job job) {

        JobResponseDTO response = new JobResponseDTO();

        response.setId(job.getId());
        response.setTitle(job.getTitle());
        response.setDescription(job.getDescription());
        response.setRequiredSkills(job.getRequiredSkills());
        response.setLocation(job.getLocation());
        response.setEmploymentType(job.getEmploymentType());
        response.setMinSalary(job.getMinSalary());
        response.setMaxSalary(job.getMaxSalary());
        response.setApplicationDeadline(job.getApplicationDeadline());
        response.setStatus(job.getStatus());
        response.setCompanyName(job.getRecruiter().getCompanyName());
        response.setCreatedAt(job.getCreatedAt());

        return response;
    }

    @Transactional(readOnly = true)
    public List<JobResponseDTO> getAllOpenJobs() {

        return jobRepository
                .findByStatusOrderByCreatedAtDesc("OPEN")
                .stream()
                .map(this::convertToResponse)
                .toList();
    }
}
