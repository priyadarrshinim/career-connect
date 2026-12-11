
package com.example.CareerConnect.Service;

import com.example.CareerConnect.Entity.CandidateProfile;
import com.example.CareerConnect.Entity.Role;
import com.example.CareerConnect.Entity.User;
import com.example.CareerConnect.Repository.CandidateProfileRepository;
import com.example.CareerConnect.Repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class CandidateProfileService {

    private final CandidateProfileRepository profileRepository;
    private final UserRepository userRepository;

    public CandidateProfileService(
            CandidateProfileRepository profileRepository,
            UserRepository userRepository) {
        this.profileRepository = profileRepository;
        this.userRepository = userRepository;
    }




    @Transactional
    public CandidateProfile createProfile(
            String email, CandidateProfile profile) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new IllegalArgumentException("User not found"));

        if (user.getRole() != Role.CANDIDATE) {
            throw new IllegalArgumentException(
                    "Only candidates can create candidate profiles");
        }

        if (profileRepository.existsByUserId(user.getId())) {
            throw new IllegalArgumentException(
                    "Candidate profile already exists");
        }

        profile.setId(null);
        profile.setUser(user);

        return profileRepository.save(profile);
    }


    public boolean profileExists(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new IllegalArgumentException("User not found"));

        return profileRepository.existsByUserId(user.getId());
    }

}
