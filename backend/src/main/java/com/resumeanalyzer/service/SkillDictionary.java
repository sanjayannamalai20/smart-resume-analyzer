package com.resumeanalyzer.service;

import com.resumeanalyzer.model.Skill;
import org.springframework.stereotype.Component;

import java.util.*;

/**
 * Central dictionary of known tech skills.
 * Each entry maps a canonical skill name → Skill object (with category).
 * Keywords list covers common aliases and abbreviations.
 */
@Component
public class SkillDictionary {

    // Map from lowercase keyword → canonical Skill
    private final Map<String, Skill> keywordToSkill = new LinkedHashMap<>();

    public SkillDictionary() {
        // ── Languages ────────────────────────────────────────
        register("java",          "Java",       "Language");
        register("python",        "Python",     "Language");
        register("javascript",    "JavaScript", "Language");
        register("typescript",    "TypeScript", "Language");
        register("kotlin",        "Kotlin",     "Language");
        register("scala",         "Scala",      "Language");
        register("go",            "Go",         "Language");
        register("golang",        "Go",         "Language");
        register("rust",          "Rust",       "Language");
        register("c#",            "C#",         "Language");
        register("csharp",        "C#",         "Language");
        register("c++",           "C++",        "Language");
        register("cpp",           "C++",        "Language");
        register("ruby",          "Ruby",       "Language");
        register("php",           "PHP",        "Language");
        register("swift",         "Swift",      "Language");
        register("r",             "R",          "Language");

        // ── Frameworks / Libraries ───────────────────────────
        register("spring boot",   "Spring Boot",   "Framework");
        register("springboot",    "Spring Boot",   "Framework");
        register("spring",        "Spring",        "Framework");
        register("react",         "React",         "Framework");
        register("reactjs",       "React",         "Framework");
        register("react.js",      "React",         "Framework");
        register("angular",       "Angular",       "Framework");
        register("angularjs",     "Angular",       "Framework");
        register("vue",           "Vue.js",        "Framework");
        register("vue.js",        "Vue.js",        "Framework");
        register("node",          "Node.js",       "Framework");
        register("node.js",       "Node.js",       "Framework");
        register("nodejs",        "Node.js",       "Framework");
        register("express",       "Express.js",    "Framework");
        register("django",        "Django",        "Framework");
        register("flask",         "Flask",         "Framework");
        register("fastapi",       "FastAPI",       "Framework");
        register("hibernate",     "Hibernate",     "Framework");
        register("jpa",           "JPA",           "Framework");
        register("next.js",       "Next.js",       "Framework");
        register("nextjs",        "Next.js",       "Framework");
        register("graphql",       "GraphQL",       "Framework");

        // ── Databases ────────────────────────────────────────
        register("mysql",         "MySQL",         "Database");
        register("postgresql",    "PostgreSQL",    "Database");
        register("postgres",      "PostgreSQL",    "Database");
        register("mongodb",       "MongoDB",       "Database");
        register("redis",         "Redis",         "Database");
        register("cassandra",     "Cassandra",     "Database");
        register("oracle",        "Oracle DB",     "Database");
        register("sqlite",        "SQLite",        "Database");
        register("elasticsearch", "Elasticsearch", "Database");
        register("dynamo",        "DynamoDB",      "Database");
        register("dynamodb",      "DynamoDB",      "Database");
        register("mssql",         "SQL Server",    "Database");
        register("sql server",    "SQL Server",    "Database");
        register("sql",           "SQL",           "Database");

        // ── Cloud ────────────────────────────────────────────
        register("aws",           "AWS",           "Cloud");
        register("amazon web",    "AWS",           "Cloud");
        register("azure",         "Azure",         "Cloud");
        register("gcp",           "GCP",           "Cloud");
        register("google cloud",  "GCP",           "Cloud");
        register("s3",            "AWS S3",        "Cloud");
        register("lambda",        "AWS Lambda",    "Cloud");
        register("ec2",           "AWS EC2",       "Cloud");

        // ── DevOps / Tools ───────────────────────────────────
        register("docker",        "Docker",        "DevOps");
        register("kubernetes",    "Kubernetes",    "DevOps");
        register("k8s",           "Kubernetes",    "DevOps");
        register("jenkins",       "Jenkins",       "DevOps");
        register("git",           "Git",           "DevOps");
        register("github",        "GitHub",        "DevOps");
        register("gitlab",        "GitLab",        "DevOps");
        register("ci/cd",         "CI/CD",         "DevOps");
        register("cicd",          "CI/CD",         "DevOps");
        register("terraform",     "Terraform",     "DevOps");
        register("ansible",       "Ansible",       "DevOps");
        register("maven",         "Maven",         "DevOps");
        register("gradle",        "Gradle",        "DevOps");
        register("linux",         "Linux",         "DevOps");

        // ── Architecture / Concepts ──────────────────────────
        register("microservices", "Microservices",  "Architecture");
        register("rest api",      "REST APIs",      "Architecture");
        register("restful",       "REST APIs",      "Architecture");
        register("rest",          "REST APIs",      "Architecture");
        register("grpc",          "gRPC",           "Architecture");
        register("kafka",         "Kafka",          "Architecture");
        register("rabbitmq",      "RabbitMQ",       "Architecture");
        register("websocket",     "WebSockets",     "Architecture");
        register("oauth",         "OAuth",          "Architecture");
        register("jwt",           "JWT",            "Architecture");
        register("tdd",           "TDD",            "Architecture");
        register("agile",         "Agile",          "Architecture");
        register("scrum",         "Scrum",          "Architecture");

        // ── ML / Data ────────────────────────────────────────
        register("machine learning","Machine Learning","ML/Data");
        register("ml",            "Machine Learning","ML/Data");
        register("deep learning", "Deep Learning",  "ML/Data");
        register("tensorflow",    "TensorFlow",     "ML/Data");
        register("pytorch",       "PyTorch",        "ML/Data");
        register("pandas",        "Pandas",         "ML/Data");
        register("numpy",         "NumPy",          "ML/Data");
        register("spark",         "Apache Spark",   "ML/Data");
        register("hadoop",        "Hadoop",         "ML/Data");
    }

    private void register(String keyword, String canonicalName, String category) {
        keywordToSkill.put(
            keyword.toLowerCase(),
            Skill.builder().name(canonicalName).category(category).build()
        );
    }

    /**
     * Find all skills mentioned in a block of text.
     * Returns a deduplicated set of canonical Skill objects.
     */
    public Set<Skill> extractSkills(String text) {
        if (text == null || text.isBlank()) return Collections.emptySet();
        String lower = text.toLowerCase();

        Set<String> seenNames = new LinkedHashSet<>();
        Set<Skill> found = new LinkedHashSet<>();

        for (Map.Entry<String, Skill> entry : keywordToSkill.entrySet()) {
            String keyword = entry.getKey();
            Skill skill = entry.getValue();

            // Word-boundary check to avoid false positives (e.g. "go" inside "django")
            if (containsWord(lower, keyword) && !seenNames.contains(skill.getName())) {
                found.add(skill);
                seenNames.add(skill.getName());
            }
        }
        return found;
    }

    /**
     * Simple whole-word / whole-phrase check.
     * Wraps short single-char keywords in strict boundaries.
     */
    private boolean containsWord(String text, String keyword) {
        // Multi-word keywords: substring match is fine
        if (keyword.contains(" ")) {
            return text.contains(keyword);
        }
        // Single-word: require word boundary
        // Using regex would be expensive in a loop; use index + boundary chars instead
        int idx = text.indexOf(keyword);
        while (idx >= 0) {
            boolean startOk = (idx == 0) || !Character.isLetterOrDigit(text.charAt(idx - 1));
            boolean endOk = (idx + keyword.length() >= text.length())
                    || !Character.isLetterOrDigit(text.charAt(idx + keyword.length()));
            if (startOk && endOk) return true;
            idx = text.indexOf(keyword, idx + 1);
        }
        return false;
    }

    /** Expose all registered skill aliases (for testing). */
    public Map<String, Skill> getAllKeywords() {
        return Collections.unmodifiableMap(keywordToSkill);
    }
}
