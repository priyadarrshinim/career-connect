package com.example.CareerConnect.Service;

import com.example.CareerConnect.Entity.JobApplication;

import java.util.List;

public interface JobApplicationService {


  List<JobApplication> findAllJobApplicationsByCareerId(long careerId);

  int countJobApplicationsByCareerId(long careerId);

  List<JobApplication> findAll();


  JobApplication findAllByCareerId(long careerId);

  JobApplication createJobApplication(JobApplication jobApplication);

  JobApplication updateJobApplication(long id,JobApplication jobApplication);

  JobApplication partialUpdateJobApplication(long id, JobApplication jobApplication);

  void deleteJobApplication(long id);
}
