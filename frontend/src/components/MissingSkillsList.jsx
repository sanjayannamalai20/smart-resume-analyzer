import React from 'react';
import { Card, ProgressBar } from 'react-bootstrap';

export default function MissingSkillsList({ matchedSkills = [], missingSkills = [], suggestions = [] }) {
  return (
    <div className="row g-3">
      {/* Matched Skills */}
      <div className="col-md-6 fade-up fade-up-3">
        <Card className="h-100">
          <Card.Body className="py-4">
            <p className="section-eyebrow">Found in Resume</p>
            <h3 className="section-title">
              Matched Skills
              <span
                className="ms-2"
                style={{
                  fontSize: '0.78rem',
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--brand-success)',
                  fontWeight: 400,
                }}
              >
                {matchedSkills.length} skills
              </span>
            </h3>

            {matchedSkills.length === 0 ? (
              <p style={{ color: 'var(--brand-muted)', fontSize: '0.88rem' }}>
                No matched skills found.
              </p>
            ) : (
              <div>
                {matchedSkills.map((skill) => (
                  <span key={skill.name} className="skill-tag matched">
                    ✓ {skill.name}
                  </span>
                ))}
              </div>
            )}
          </Card.Body>
        </Card>
      </div>

      {/* Missing Skills */}
      <div className="col-md-6 fade-up fade-up-3">
        <Card className="h-100">
          <Card.Body className="py-4">
            <p className="section-eyebrow">Not Found in Resume</p>
            <h3 className="section-title">
              Missing Skills
              <span
                className="ms-2"
                style={{
                  fontSize: '0.78rem',
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--brand-danger)',
                  fontWeight: 400,
                }}
              >
                {missingSkills.length} skills
              </span>
            </h3>

            {missingSkills.length === 0 ? (
              <p style={{ color: 'var(--brand-muted)', fontSize: '0.88rem' }}>
                Great — no missing skills detected!
              </p>
            ) : (
              <div>
                {missingSkills.map((skill) => (
                  <span key={skill.name} className="skill-tag missing">
                    ✗ {skill.name}
                  </span>
                ))}
              </div>
            )}
          </Card.Body>
        </Card>
      </div>

      {/* Improvement Suggestions */}
      {suggestions.length > 0 && (
        <div className="col-12 fade-up fade-up-4">
          <Card>
            <Card.Body className="py-4">
              <p className="section-eyebrow">Recommendations</p>
              <h3 className="section-title">How to Improve Your Match</h3>
              <div className="row g-3">
                {suggestions.map((s, i) => (
                  <div key={i} className="col-md-4">
                    <div
                      style={{
                        padding: '1rem',
                        border: '1px solid var(--brand-border)',
                        borderRadius: 'var(--radius-md)',
                        height: '100%',
                      }}
                    >
                      <div
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.72rem',
                          color: 'var(--brand-accent)',
                          marginBottom: '0.35rem',
                          textTransform: 'uppercase',
                          letterSpacing: '0.06em',
                        }}
                      >
                        {s.type || 'Skill Gap'}
                      </div>
                      <p
                        style={{
                          fontWeight: 600,
                          fontSize: '0.9rem',
                          margin: '0 0 0.4rem',
                        }}
                      >
                        {s.skill}
                      </p>
                      <p
                        style={{
                          color: 'var(--brand-muted)',
                          fontSize: '0.82rem',
                          margin: 0,
                        }}
                      >
                        {s.description}
                      </p>
                      <div className="mt-2">
                        <div
                          style={{
                            fontSize: '0.72rem',
                            fontFamily: 'var(--font-mono)',
                            color: 'var(--brand-muted)',
                            marginBottom: 4,
                          }}
                        >
                          Priority: {s.priority || 'Medium'}
                        </div>
                        <ProgressBar
                          now={s.priority === 'High' ? 90 : s.priority === 'Medium' ? 55 : 25}
                          style={{ height: 4 }}
                          variant={s.priority === 'High' ? 'danger' : s.priority === 'Medium' ? 'warning' : 'success'}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card>
        </div>
      )}
    </div>
  );
}
