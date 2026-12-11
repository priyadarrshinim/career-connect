
package com.example.CareerConnect.Repository;

import com.example.CareerConnect.Entity.Job;
import com.example.CareerConnect.Entity.RecruiterProfile;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface JobRepository extends JpaRepository<Job, Long> {

    List<Job> findByRecruiter(RecruiterProfile recruiter);

    List<Job> findByStatus(String status);

    List<Job> findByStatusOrderByCreatedAtDesc(String status);
}
