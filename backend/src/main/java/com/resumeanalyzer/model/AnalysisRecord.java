package com.resumeanalyzer.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "analysis_records")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AnalysisRecord {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "candidate_name")
    private String candidateName;

    @Column(name = "job_title")
    private String jobTitle;

    @Column(name = "match_score")
    private Integer matchScore;

    // Comma-separated skill names stored as TEXT
    @Column(name = "matched_skills", columnDefinition = "TEXT")
    private String matchedSkillsRaw;

    @Column(name = "missing_skills", columnDefinition = "TEXT")
    private String missingSkillsRaw;

    @Column(name = "suggestions", columnDefinition = "TEXT")
    private String suggestionsRaw;

    // Full extracted resume text for future re-analysis
    @Column(name = "resume_text", columnDefinition = "MEDIUMTEXT")
    private String resumeText;

    @Column(name = "job_description", columnDefinition = "TEXT")
    private String jobDescription;

    @Column(name = "analyzed_at")
    private LocalDateTime analyzedAt;

    @PrePersist
    public void prePersist() {
        if (analyzedAt == null) {
            analyzedAt = LocalDateTime.now();
        }
    }
}
