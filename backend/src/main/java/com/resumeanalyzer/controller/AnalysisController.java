package com.resumeanalyzer.controller;

import com.resumeanalyzer.dto.AnalysisResultDTO;
import com.resumeanalyzer.service.AnalysisService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;

@Slf4j
@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class AnalysisController {

    private final AnalysisService analysisService;

    // ── POST /api/analyze ─────────────────────────────────────
    /**
     * Accepts multipart/form-data:
     *   - resume         : PDF file
     *   - jobDescription : plain text string
     */
    @PostMapping("/analyze")
    public ResponseEntity<AnalysisResultDTO> analyze(
            @RequestPart("resume") MultipartFile resume,
            @RequestPart("jobDescription") String jobDescription
    ) {
        if (resume == null || resume.isEmpty()) {
            return ResponseEntity.badRequest().build();
        }
        if (jobDescription == null || jobDescription.isBlank()) {
            return ResponseEntity.badRequest().build();
        }

        log.info("Received analysis request — file: {}, jd length: {}",
                resume.getOriginalFilename(), jobDescription.length());

        AnalysisResultDTO result = analysisService.analyze(resume, jobDescription);
        return ResponseEntity.ok(result);
    }

    // ── GET /api/history ──────────────────────────────────────
    @GetMapping("/history")
    public ResponseEntity<List<AnalysisResultDTO>> getHistory() {
        return ResponseEntity.ok(analysisService.getAllHistory());
    }

    // ── GET /api/history/{id} ─────────────────────────────────
    @GetMapping("/history/{id}")
    public ResponseEntity<AnalysisResultDTO> getById(@PathVariable Long id) {
        return ResponseEntity.ok(analysisService.getById(id));
    }

    // ── DELETE /api/history/{id} ──────────────────────────────
    @DeleteMapping("/history/{id}")
    public ResponseEntity<Map<String, String>> deleteById(@PathVariable Long id) {
        analysisService.deleteById(id);
        return ResponseEntity.ok(Map.of("message", "Deleted successfully"));
    }

    // ── GET /api/health ───────────────────────────────────────
    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        return ResponseEntity.ok(Map.of("status", "UP", "service", "resume-analyzer"));
    }
}
