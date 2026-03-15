package com.resumeanalyzer.service;

import com.resumeanalyzer.model.Skill;
import com.resumeanalyzer.model.Suggestion;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class MatchingService {

    private final SkillDictionary skillDictionary;

    // ── Public API ────────────────────────────────────────────

    public Set<Skill> extractJobSkills(String jobDescription) {
        return skillDictionary.extractSkills(jobDescription);
    }

    public Set<Skill> extractResumeSkills(String resumeText) {
        return skillDictionary.extractSkills(resumeText);
    }

    /**
     * Returns skills present in both the job description AND the resume.
     */
    public List<Skill> computeMatchedSkills(Set<Skill> jobSkills, Set<Skill> resumeSkills) {
        Set<String> resumeSkillNames = resumeSkills.stream()
                .map(Skill::getName)
                .collect(Collectors.toSet());

        return jobSkills.stream()
                .filter(s -> resumeSkillNames.contains(s.getName()))
                .sorted(Comparator.comparing(Skill::getCategory).thenComparing(Skill::getName))
                .collect(Collectors.toList());
    }

    /**
     * Returns skills required by the job but absent from the resume.
     */
    public List<Skill> computeMissingSkills(Set<Skill> jobSkills, Set<Skill> resumeSkills) {
        Set<String> resumeSkillNames = resumeSkills.stream()
                .map(Skill::getName)
                .collect(Collectors.toSet());

        return jobSkills.stream()
                .filter(s -> !resumeSkillNames.contains(s.getName()))
                .sorted(Comparator.comparing(Skill::getCategory).thenComparing(Skill::getName))
                .collect(Collectors.toList());
    }

    /**
     * Score = matched / total job skills * 100 (clamped 0–100).
     * Gives partial credit — a job with 1 skill and 1 match = 100%.
     */
    public int calculateMatchScore(List<Skill> matchedSkills, Set<Skill> jobSkills) {
        if (jobSkills.isEmpty()) return 0;
        double raw = (double) matchedSkills.size() / jobSkills.size() * 100.0;
        return (int) Math.min(100, Math.round(raw));
    }

    /**
     * Generate actionable improvement suggestions for missing skills.
     * Priority is determined by how commonly a skill appears in job postings
     * (approximated by category weight).
     */
    public List<Suggestion> generateSuggestions(List<Skill> missingSkills) {
        if (missingSkills.isEmpty()) return Collections.emptyList();

        // Weight map: higher weight → Higher priority suggestion
        Map<String, Integer> categoryWeight = Map.of(
            "Language",     5,
            "Framework",    4,
            "Database",     4,
            "Cloud",        3,
            "DevOps",       3,
            "Architecture", 2,
            "ML/Data",      2
        );

        return missingSkills.stream()
                .map(skill -> {
                    int weight = categoryWeight.getOrDefault(skill.getCategory(), 1);
                    String priority = weight >= 4 ? "High" : weight == 3 ? "Medium" : "Low";
                    return Suggestion.builder()
                            .skill(skill.getName())
                            .type("Skill Gap")
                            .description(buildSuggestionText(skill))
                            .priority(priority)
                            .build();
                })
                .sorted(Comparator.comparing(s -> priorityOrder(s.getPriority())))
                .limit(9) // Cap at 9 suggestions for UI clarity
                .collect(Collectors.toList());
    }

    // ── Helpers ───────────────────────────────────────────────

    private int priorityOrder(String priority) {
        return switch (priority) {
            case "High"   -> 0;
            case "Medium" -> 1;
            default       -> 2;
        };
    }

    private String buildSuggestionText(Skill skill) {
        return switch (skill.getCategory()) {
            case "Language"  -> "Add " + skill.getName() + " projects to your portfolio or highlight related experience.";
            case "Framework" -> "Build a sample project using " + skill.getName() + " and add it to your resume.";
            case "Database"  -> "Complete a " + skill.getName() + " course and include hands-on projects.";
            case "Cloud"     -> "Earn a " + skill.getName() + " certification (e.g., AWS SAA, GCP ACE) to demonstrate cloud skills.";
            case "DevOps"    -> "Set up a " + skill.getName() + " pipeline in a personal project to gain practical experience.";
            default          -> "Gain practical experience with " + skill.getName() + " and document it in your resume.";
        };
    }

    /**
     * Attempt to extract a job title from the first 300 characters of the JD.
     */
    public String extractJobTitle(String jobDescription) {
        if (jobDescription == null || jobDescription.isBlank()) return "Unknown";
        String[] lines = jobDescription.split("\\r?\\n");
        for (String line : lines) {
            String cleaned = line.trim();
            if (!cleaned.isEmpty() && cleaned.length() < 80
                    && (cleaned.toLowerCase().contains("developer")
                    || cleaned.toLowerCase().contains("engineer")
                    || cleaned.toLowerCase().contains("analyst")
                    || cleaned.toLowerCase().contains("architect")
                    || cleaned.toLowerCase().contains("manager")
                    || cleaned.toLowerCase().contains("lead"))) {
                return cleaned;
            }
        }
        return "Software Role";
    }
}
