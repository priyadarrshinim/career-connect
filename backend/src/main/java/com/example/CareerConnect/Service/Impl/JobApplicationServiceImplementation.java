package com.example.CareerConnect.Service.Impl;

import com.example.CareerConnect.Entity.JobApplication;
import com.example.CareerConnect.Repository.JobApplicationRepository;
import com.example.CareerConnect.Service.JobApplicationService;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class JobApplicationServiceImplementation implements JobApplicationService {

    private final JobApplicationRepository jobApplicationRepository;
    public JobApplicationServiceImplementation(JobApplicationRepository jobApplicationRepository) {
        this.jobApplicationRepository=jobApplicationRepository;
    }

    public List<JobApplication> findAll(){
        return jobApplicationRepository.findAll();
    }

    @Override
    public JobApplication findAllByCareerId(long careerId){
        return jobApplicationRepository.findById(careerId).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND));
    }

    public JobApplication createJobApplication(JobApplication jobApplication){
        return jobApplicationRepository.save(jobApplication);

    }
@Override
    public JobApplication updateJobApplication(long id,JobApplication jobApplicationdetails){
        JobApplication exisitingjobApplication=jobApplicationRepository.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND));
    exisitingjobApplication.setJobTitle(jobApplicationdetails.getJobTitle());
    exisitingjobApplication.setCompanyName(jobApplicationdetails.getCompanyName());
    exisitingjobApplication.setApplicationDate(jobApplicationdetails.getApplicationDate());
    exisitingjobApplication.setStatus(jobApplicationdetails.getStatus());

        return jobApplicationRepository.save(exisitingjobApplication);
    }


    @Override
    public JobApplication partialUpdateJobApplication(long id, JobApplication jobApplicationdetails){
        JobApplication existingjobApplication=jobApplicationRepository.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND));
        if(jobApplicationdetails.getJobTitle()!=null){
            existingjobApplication.setJobTitle(jobApplicationdetails.getJobTitle());
        }
        if(jobApplicationdetails.getCompanyName()!=null){
            existingjobApplication.setCompanyName(jobApplicationdetails.getCompanyName());
        }
        if(jobApplicationdetails.getApplicationDate()!=null){
            existingjobApplication.setApplicationDate(jobApplicationdetails.getApplicationDate());
        }
        if(jobApplicationdetails.getStatus()!=null){
            existingjobApplication.setStatus(jobApplicationdetails.getStatus());
        }
        return jobApplicationRepository.save(existingjobApplication);
    }

    @Override
    public void deleteJobApplication(long id){
        if(!jobApplicationRepository.existsById(id)){
           throw new ResponseStatusException(HttpStatus.NOT_FOUND,"Application doesnt exist for the id:"+id);
        }
        jobApplicationRepository.deleteById(id);
    }



    @Override
    public List<JobApplication> findAllJobApplicationsByCareerId(long careerId) {
        return jobApplicationRepository.findAll();
    }

    @Override
    public int countJobApplicationsByCareerId(long careerId) {
        return Math.toIntExact(jobApplicationRepository.count());
    }
}
