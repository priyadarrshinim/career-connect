
package com.example.CareerConnect.Repository;

import com.example.CareerConnect.Entity.JobApplication;
import com.example.CareerConnect.Entity.CandidateProfile;
import com.example.CareerConnect.Entity.Job;
import com.example.CareerConnect.Entity.RecruiterProfile;
import com.example.CareerConnect.Entity.ApplicationStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface JobApplicationRepository
        extends JpaRepository<JobApplication, Long> {

    boolean existsByCandidateAndJob(
            CandidateProfile candidate, Job job);

    List<JobApplication> findByCandidate(
            CandidateProfile candidate);

    List<JobApplication> findByJobRecruiter(
            RecruiterProfile recruiter);

    List<JobApplication> findByJobRecruiterAndStatus(
            RecruiterProfile recruiter, ApplicationStatus status);
}
