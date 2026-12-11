
package com.example.CareerConnect.Service;

import com.example.CareerConnect.DTO.ApplyJobRequestDTO;
import com.example.CareerConnect.DTO.JobApplicationResponseDTO;
import com.example.CareerConnect.Entity.*;
import com.example.CareerConnect.Repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class JobApplicationService {

  private final JobApplicationRepository applicationRepository;
  private final UserRepository userRepository;
  private final CandidateProfileRepository candidateProfileRepository;
  private final JobRepository jobRepository;
  private final RecruiterProfileRepository recruiterProfileRepository;

  public JobApplicationService(
          JobApplicationRepository applicationRepository,
          UserRepository userRepository,
          CandidateProfileRepository candidateProfileRepository,
          JobRepository jobRepository,
          RecruiterProfileRepository recruiterProfileRepository) {

    this.applicationRepository = applicationRepository;
    this.userRepository = userRepository;
    this.candidateProfileRepository = candidateProfileRepository;
    this.jobRepository = jobRepository;
    this.recruiterProfileRepository = recruiterProfileRepository;
  }


  @Transactional
  public JobApplicationResponseDTO applyForJob(
          String email,
          Long jobId,
          ApplyJobRequestDTO request) {

    User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new IllegalArgumentException("User not found"));

    if (user.getRole() != Role.CANDIDATE) {
      throw new IllegalArgumentException("Only candidates can apply for jobs");
    }

    CandidateProfile candidate = candidateProfileRepository
            .findByUserId(user.getId())
            .orElseThrow(() ->
                    new IllegalArgumentException("Candidate profile not found"));

    Job job = jobRepository.findById(jobId)
            .orElseThrow(() -> new IllegalArgumentException("Job not found"));

    if (!"OPEN".equals(job.getStatus())) {
      throw new IllegalArgumentException("This job is not open for applications");
    }

    if (job.getApplicationDeadline() != null &&
            job.getApplicationDeadline().isBefore(java.time.LocalDate.now())) {
      throw new IllegalArgumentException("Application deadline has passed");
    }

    if (applicationRepository.existsByCandidateAndJob(candidate, job)) {
      throw new IllegalArgumentException("You have already applied for this job");
    }

    JobApplication application = new JobApplication();
    application.setCandidate(candidate);
    application.setJob(job);
    application.setStatus(ApplicationStatus.APPLIED);
    application.setCoverLetter(request.getCoverLetter());

    JobApplication saved = applicationRepository.save(application);

    return convertToResponse(saved);
  }


  private JobApplicationResponseDTO convertToResponse(
          JobApplication application) {

    JobApplicationResponseDTO response =
            new JobApplicationResponseDTO();

    response.setId(application.getId());
    response.setJobId(application.getJob().getId());
    response.setJobTitle(application.getJob().getTitle());
    response.setCompanyName(
            application.getJob().getRecruiter().getCompanyName());

    response.setCandidateName(
            application.getCandidate().getUser().getName());

    response.setCandidateEmail(
            application.getCandidate().getUser().getEmail());

    response.setStatus(application.getStatus());
    response.setAppliedAt(application.getAppliedAt());

    return response;
  }




  @Transactional(readOnly = true)
  public java.util.List<JobApplicationResponseDTO> getMyApplications(
          String email) {

    User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new IllegalArgumentException("User not found"));

    if (user.getRole() != Role.CANDIDATE) {
      throw new IllegalArgumentException(
              "Only candidates can view their applications");
    }

    CandidateProfile candidate = candidateProfileRepository
            .findByUserId(user.getId())
            .orElseThrow(() ->
                    new IllegalArgumentException("Candidate profile not found"));

    return applicationRepository.findByCandidate(candidate)
            .stream()
            .map(this::convertToResponse)
            .toList();
  }


  @Transactional
  public JobApplicationResponseDTO updateApplicationStatus(
          String email,
          Long applicationId,
          ApplicationStatus newStatus) {

    User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new IllegalArgumentException("User not found"));

    if (user.getRole() != Role.RECRUITER) {
      throw new IllegalArgumentException(
              "Only recruiters can update application status");
    }

    RecruiterProfile recruiter = recruiterProfileRepository
            .findByUserId(user.getId())
            .orElseThrow(() ->
                    new IllegalArgumentException("Recruiter profile not found"));

    JobApplication application = applicationRepository.findById(applicationId)
            .orElseThrow(() ->
                    new IllegalArgumentException("Application not found"));

    if (!application.getJob().getRecruiter().getId()
            .equals(recruiter.getId())) {
      throw new IllegalArgumentException(
              "You cannot update applications for another recruiter's jobs");
    }

    if (newStatus == ApplicationStatus.APPLIED) {
      throw new IllegalArgumentException(
              "Cannot change an application back to APPLIED");
    }

    application.setStatus(newStatus);

    JobApplication updated = applicationRepository.save(application);

    return convertToResponse(updated);
  }


  @Transactional(readOnly = true)
  public java.util.List<JobApplicationResponseDTO> getApplicationsForRecruiter(
          String email) {

    User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new IllegalArgumentException("User not found"));

    if (user.getRole() != Role.RECRUITER) {
      throw new IllegalArgumentException(
              "Only recruiters can view applications");
    }

    RecruiterProfile recruiter = recruiterProfileRepository
            .findByUserId(user.getId())
            .orElseThrow(() ->
                    new IllegalArgumentException("Recruiter profile not found"));

    return applicationRepository.findByJobRecruiter(recruiter)
            .stream()
            .map(this::convertToResponse)
            .toList();
  }

}
