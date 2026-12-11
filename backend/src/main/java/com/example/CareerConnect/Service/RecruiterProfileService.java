
package com.example.CareerConnect.Service;

import com.example.CareerConnect.Entity.RecruiterProfile;
import com.example.CareerConnect.Entity.Role;
import com.example.CareerConnect.Entity.User;
import com.example.CareerConnect.Repository.RecruiterProfileRepository;
import com.example.CareerConnect.Repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class RecruiterProfileService {

    private final RecruiterProfileRepository profileRepository;
    private final UserRepository userRepository;

    public RecruiterProfileService(
            RecruiterProfileRepository profileRepository,
            UserRepository userRepository) {
        this.profileRepository = profileRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public RecruiterProfile createProfile(
            String email, RecruiterProfile profile) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new IllegalArgumentException("User not found"));


        if (user.getRole() != Role.RECRUITER) {
            throw new IllegalArgumentException(
                    "Only recruiters can create recruiter profiles");
        }

        if (profileRepository.existsByUserId(user.getId())) {
            throw new IllegalArgumentException(
                    "Recruiter profile already exists");
        }

        profile.setId(null);
        profile.setUser(user);

        return profileRepository.save(profile);
    }

    public boolean profileExists(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        return profileRepository.existsByUserId(user.getId());
    }
}
