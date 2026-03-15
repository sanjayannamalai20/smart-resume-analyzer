import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAnalysisContext } from '../context/AnalysisContext';
import MatchScoreCard from '../components/MatchScoreCard';
import SkillsChart from '../components/SkillsChart';
import MissingSkillsList from '../components/MissingSkillsList';

export default function ResultsPage() {
  const { analysisResult, clearResult } = useAnalysisContext();
  const navigate = useNavigate();

  if (!analysisResult) {
    return (
      <div className="d-flex flex-column align-items-center justify-content-center" style={{ minHeight: '60vh' }}>
        <p style={{ fontFamily: 'var(--font-mono)', color: 'var(--brand-muted)', fontSize: '0.9rem' }}>
          No analysis result yet.
        </p>
        <button className="btn-analyze mt-3" style={{ width: 'auto' }} onClick={() => navigate('/')}>
          ← Back to Upload
        </button>
      </div>
    );
  }

  const {
    matchScore = 0,
    matchedSkills = [],
    missingSkills = [],
    suggestions = [],
    candidateName,
    jobTitle,
    analyzedAt,
  } = analysisResult;

  const handleNewAnalysis = () => {
    clearResult();
    navigate('/');
  };

  return (
    <>
      {/* Header bar */}
      <div className="results-header">
        <Container>
          <div className="d-flex align-items-start justify-content-between flex-wrap gap-3">
            <div>
              <h2>Analysis Results</h2>
              <p className="sub">
                {candidateName && <span>{candidateName} · </span>}
                {jobTitle && <span>{jobTitle} · </span>}
                {analyzedAt && new Date(analyzedAt).toLocaleString()}
              </p>
            </div>
            <div className="d-flex gap-2">
              <button
                onClick={() => navigate('/history')}
                style={{
                  background: 'transparent',
                  border: '1px solid #374151',
                  color: '#9ca3af',
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.5rem 1.2rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  cursor: 'pointer',
                  transition: 'all 0.15s',
                }}
              >
                History
              </button>
              <button
                onClick={handleNewAnalysis}
                className="btn-analyze"
                style={{ width: 'auto', padding: '0.5rem 1.4rem' }}
              >
                + New Analysis
              </button>
            </div>
          </div>
        </Container>
      </div>

      {/* Content */}
      <Container className="py-4">
        {/* Score + Chart row */}
        <Row className="g-3 mb-3">
          <Col md={4}>
            <MatchScoreCard score={matchScore} />
          </Col>
          <Col md={8}>
            <SkillsChart matchedSkills={matchedSkills} missingSkills={missingSkills} />
          </Col>
        </Row>

        {/* Skills + Suggestions */}
        <MissingSkillsList
          matchedSkills={matchedSkills}
          missingSkills={missingSkills}
          suggestions={suggestions}
        />

        {/* Quick stats footer */}
        <div
          className="mt-4 p-3 fade-up"
          style={{
            border: '1px solid var(--brand-border)',
            borderRadius: 'var(--radius-md)',
            display: 'flex',
            gap: '2rem',
            flexWrap: 'wrap',
          }}
        >
          {[
            ['Total Skills in JD', matchedSkills.length + missingSkills.length],
            ['Matched', matchedSkills.length],
            ['Missing', missingSkills.length],
            ['Suggestions', suggestions.length],
          ].map(([label, val]) => (
            <div key={label}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--brand-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                {label}
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.4rem', fontWeight: 700 }}>
                {val}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </>
  );
}
