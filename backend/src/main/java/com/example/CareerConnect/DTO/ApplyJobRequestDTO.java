
package com.example.CareerConnect.DTO;

import jakarta.validation.constraints.Size;

public class ApplyJobRequestDTO {

    @Size(max = 2000)
    private String coverLetter;

    public String getCoverLetter() {
        return coverLetter;
    }

    public void setCoverLetter(String coverLetter) {
        this.coverLetter = coverLetter;
    }
}
