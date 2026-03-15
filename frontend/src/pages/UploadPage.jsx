import React, { useState } from 'react';
import { Container, Row, Col, Alert } from 'react-bootstrap';
import ResumeUploader from '../components/ResumeUploader';
import JobDescInput from '../components/JobDescInput';
import LoadingOverlay from '../components/LoadingOverlay';
import { useAnalysis } from '../hooks/useAnalysis';

export default function UploadPage() {
  const [resumeFile, setResumeFile] = useState(null);
  const [jobDesc, setJobDesc] = useState('');
  const { runAnalysis, isLoading, error } = useAnalysis();

  const canSubmit = resumeFile && jobDesc.trim().length > 20 && !isLoading;

  const handleSubmit = () => runAnalysis(resumeFile, jobDesc);

  return (
    <>
      {isLoading && <LoadingOverlay message="Extracting & analyzing resume…" />}

      <div className="upload-hero">
        <Container>
          <Row className="align-items-center g-5">
            {/* Left — hero copy */}
            <Col lg={5} className="fade-up">
              <h1>
                Match your resume<br />
                to any <span className="accent">job.</span>
              </h1>
              <p className="hero-sub mt-3">
                Upload your PDF → paste a job description<br />
                → get a skill match score in seconds.
              </p>

              <hr className="divider" />

              <div className="d-flex flex-column gap-3 mt-3">
                {[
                  ['01', 'Upload PDF', 'Resume parsed with Apache Tika'],
                  ['02', 'Add job description', 'Paste the full posting'],
                  ['03', 'Get your score', 'See matched & missing skills'],
                ].map(([num, title, sub]) => (
                  <div key={num} className="d-flex align-items-start gap-3">
                    <div className="step-num">{num}</div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{title}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--brand-muted)', fontFamily: 'var(--font-mono)' }}>
                        {sub}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Col>

            {/* Right — upload form */}
            <Col lg={7} className="fade-up fade-up-1">
              <div
                style={{
                  background: 'var(--brand-surface-2)',
                  border: '1px solid var(--brand-border)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '2rem',
                  boxShadow: 'var(--shadow-lg)',
                }}
              >
                {error && (
                  <Alert
                    variant="danger"
                    className="mb-3"
                    style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', borderRadius: 'var(--radius-sm)' }}
                  >
                    {error}
                  </Alert>
                )}

                <div className="mb-4">
                  <p className="step-label">Step 1 — Resume</p>
                  <ResumeUploader file={resumeFile} onFileAccepted={setResumeFile} />
                </div>

                <div className="mb-4">
                  <p className="step-label">Step 2 — Job Description</p>
                  <JobDescInput value={jobDesc} onChange={setJobDesc} />
                </div>

                <button
                  className="btn-analyze"
                  onClick={handleSubmit}
                  disabled={!canSubmit}
                >
                  {isLoading ? 'Analyzing…' : '→ Analyze Match'}
                </button>

                {!canSubmit && !isLoading && (
                  <p
                    className="text-center mt-2"
                    style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--brand-muted)' }}
                  >
                    {!resumeFile
                      ? 'Upload a PDF to continue'
                      : 'Add more job description text'}
                  </p>
                )}
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
}
