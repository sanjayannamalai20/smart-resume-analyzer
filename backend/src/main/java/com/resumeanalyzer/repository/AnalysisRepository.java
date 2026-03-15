package com.resumeanalyzer.repository;

import com.resumeanalyzer.model.AnalysisRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AnalysisRepository extends JpaRepository<AnalysisRecord, Long> {

    // Latest records first
    List<AnalysisRecord> findAllByOrderByAnalyzedAtDesc();

    // Filter by candidate name
    List<AnalysisRecord> findByCandidateNameContainingIgnoreCaseOrderByAnalyzedAtDesc(String name);

    // Filter by score threshold
    List<AnalysisRecord> findByMatchScoreGreaterThanEqualOrderByAnalyzedAtDesc(Integer minScore);
}
