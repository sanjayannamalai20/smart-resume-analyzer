package com.resumeanalyzer.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Suggestion {
    private String skill;
    private String type;         // "Skill Gap", "Certification", "Experience"
    private String description;  // Human-readable advice
    private String priority;     // "High", "Medium", "Low"
}
