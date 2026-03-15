package com.resumeanalyzer.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Skill {
    private String name;
    private String category;   // e.g. "Language", "Framework", "Tool", "Cloud"
    private String level;      // e.g. "Required", "Nice to have"
}
