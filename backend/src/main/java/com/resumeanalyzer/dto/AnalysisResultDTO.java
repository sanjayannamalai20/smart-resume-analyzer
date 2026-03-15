package com.resumeanalyzer.dto;

import com.resumeanalyzer.model.Skill;
import com.resumeanalyzer.model.Suggestion;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AnalysisResultDTO {

    private Long id;
    private String candidateName;
    private String jobTitle;
    private Integer matchScore;
    private List<Skill> matchedSkills;
    private List<Skill> missingSkills;
    private List<Suggestion> suggestions;
    private LocalDateTime analyzedAt;
}
