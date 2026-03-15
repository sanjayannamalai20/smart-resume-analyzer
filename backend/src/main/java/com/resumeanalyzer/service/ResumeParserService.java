package com.resumeanalyzer.service;

import org.apache.tika.Tika;
import org.apache.tika.exception.TikaException;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.io.InputStream;

@Service
public class ResumeParserService {

    private final Tika tika = new Tika();

    /**
     * Extract all text content from an uploaded PDF file.
     *
     * @param file  the uploaded MultipartFile (PDF)
     * @return      extracted plain text
     */
    public String extractText(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("Resume file is empty or missing");
        }

        String contentType = file.getContentType();
        if (contentType == null || !contentType.equalsIgnoreCase("application/pdf")) {
            throw new IllegalArgumentException("Only PDF files are supported. Received: " + contentType);
        }

        try (InputStream is = file.getInputStream()) {
            String extracted = tika.parseToString(is);
            if (extracted == null || extracted.isBlank()) {
                throw new IllegalStateException("Could not extract text from resume. The PDF may be image-only.");
            }
            return extracted.trim();
        } catch (IOException | TikaException e) {
            throw new RuntimeException("Failed to parse resume: " + e.getMessage(), e);
        }
    }

    /**
     * Try to extract candidate's name from the first line of resume text.
     * Assumes the name is the very first non-empty line.
     */
    public String extractCandidateName(String resumeText) {
        if (resumeText == null || resumeText.isBlank()) return "Unknown";
        String[] lines = resumeText.split("\\r?\\n");
        for (String line : lines) {
            String cleaned = line.trim();
            // Skip lines that look like headers or are too long to be a name
            if (!cleaned.isEmpty() && cleaned.length() < 60
                    && !cleaned.toLowerCase().contains("resume")
                    && !cleaned.toLowerCase().contains("curriculum")) {
                return cleaned;
            }
        }
        return "Unknown";
    }
}
