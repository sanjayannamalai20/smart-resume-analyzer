package com.resumeanalyzer.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.resumeanalyzer.dto.AnalysisResultDTO;
import com.resumeanalyzer.model.AnalysisRecord;
import com.resumeanalyzer.model.Skill;
import com.resumeanalyzer.model.Suggestion;
import com.resumeanalyzer.repository.AnalysisRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.Collections;
import java.util.List;
import java.util.Set;

@Slf4j
@Service
@RequiredArgsConstructor
public class AnalysisService {

    private final ResumeParserService parserService;
    private final MatchingService matchingService;
    private final AnalysisRepository repository;
    private final ObjectMapper objectMapper;

    // ── Main pipeline ─────────────────────────────────────────

    /**
     * Full analysis flow:
     * 1. Extract text from PDF
     * 2. Extract skills from resume & job description
     * 3. Compute matched / missing / score / suggestions
     * 4. Persist to MySQL
     * 5. Return DTO to controller
     */
    public AnalysisResultDTO analyze(MultipartFile resumeFile, String jobDescription) {
        log.info("Starting analysis for file: {}", resumeFile.getOriginalFilename());

        // Step 1 – Parse PDF
        String resumeText = parserService.extractText(resumeFile);
        String candidateName = parserService.extractCandidateName(resumeText);
        String jobTitle = matchingService.extractJobTitle(jobDescription);

        log.info("Parsed resume for: {}, job title: {}", candidateName, jobTitle);

        // Step 2 – Extract skills
        Set<Skill> jobSkills    = matchingService.extractJobSkills(jobDescription);
        Set<Skill> resumeSkills = matchingService.extractResumeSkills(resumeText);

        log.info("Job skills found: {}, Resume skills found: {}", jobSkills.size(), resumeSkills.size());

        // Step 3 – Compute results
        List<Skill> matchedSkills = matchingService.computeMatchedSkills(jobSkills, resumeSkills);
        List<Skill> missingSkills = matchingService.computeMissingSkills(jobSkills, resumeSkills);
        int score                 = matchingService.calculateMatchScore(matchedSkills, jobSkills);
        List<Suggestion> suggestions = matchingService.generateSuggestions(missingSkills);

        log.info("Score: {}% | Matched: {} | Missing: {}", score, matchedSkills.size(), missingSkills.size());

        // Step 4 – Persist
        AnalysisRecord record = AnalysisRecord.builder()
                .candidateName(candidateName)
                .jobTitle(jobTitle)
                .matchScore(score)
                .matchedSkillsRaw(toJson(matchedSkills))
                .missingSkillsRaw(toJson(missingSkills))
                .suggestionsRaw(toJson(suggestions))
                .resumeText(resumeText.length() > 10000 ? resumeText.substring(0, 10000) : resumeText)
                .jobDescription(jobDescription.length() > 5000 ? jobDescription.substring(0, 5000) : jobDescription)
                .build();

        record = repository.save(record);

        // Step 5 – Build DTO
        return AnalysisResultDTO.builder()
                .id(record.getId())
                .candidateName(candidateName)
                .jobTitle(jobTitle)
                .matchScore(score)
                .matchedSkills(matchedSkills)
                .missingSkills(missingSkills)
                .suggestions(suggestions)
                .analyzedAt(record.getAnalyzedAt())
                .build();
    }

    // ── History ───────────────────────────────────────────────

    public List<AnalysisResultDTO> getAllHistory() {
        return repository.findAllByOrderByAnalyzedAtDesc()
                .stream()
                .map(this::toDTO)
                .toList();
    }

    public AnalysisResultDTO getById(Long id) {
        AnalysisRecord record = repository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Analysis record not found: " + id));
        return toDTO(record);
    }

    public void deleteById(Long id) {
        if (!repository.existsById(id)) {
            throw new IllegalArgumentException("Analysis record not found: " + id);
        }
        repository.deleteById(id);
    }

    // ── Private helpers ───────────────────────────────────────

    private AnalysisResultDTO toDTO(AnalysisRecord r) {
        return AnalysisResultDTO.builder()
                .id(r.getId())
                .candidateName(r.getCandidateName())
                .jobTitle(r.getJobTitle())
                .matchScore(r.getMatchScore())
                .matchedSkills(fromJson(r.getMatchedSkillsRaw(), new TypeReference<List<Skill>>() {}))
                .missingSkills(fromJson(r.getMissingSkillsRaw(), new TypeReference<List<Skill>>() {}))
                .suggestions(fromJson(r.getSuggestionsRaw(), new TypeReference<List<Suggestion>>() {}))
                .analyzedAt(r.getAnalyzedAt())
                .build();
    }

    private String toJson(Object obj) {
        try {
            return objectMapper.writeValueAsString(obj);
        } catch (JsonProcessingException e) {
            log.error("Failed to serialize to JSON", e);
            return "[]";
        }
    }

    private <T> T fromJson(String json, TypeReference<T> type) {
        if (json == null || json.isBlank()) return null;
        try {
            return objectMapper.readValue(json, type);
        } catch (JsonProcessingException e) {
            log.error("Failed to deserialize JSON: {}", json, e);
            return null;
        }
    }
}
