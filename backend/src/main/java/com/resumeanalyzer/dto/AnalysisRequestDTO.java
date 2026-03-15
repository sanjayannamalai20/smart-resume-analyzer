package com.resumeanalyzer.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import org.springframework.web.multipart.MultipartFile;

@Data
public class AnalysisRequestDTO {

    private MultipartFile resume;

    @NotBlank(message = "Job description must not be blank")
    private String jobDescription;
}
