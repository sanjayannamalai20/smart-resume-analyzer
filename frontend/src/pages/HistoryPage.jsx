import React, { useEffect, useState } from 'react';
import { Container, Table, Badge, Alert, Spinner } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { fetchHistory, deleteAnalysis } from '../services/apiService';
import { useAnalysisContext } from '../context/AnalysisContext';

function scoreBadgeVariant(score) {
  if (score >= 75) return { bg: 'rgba(16,185,129,0.12)', color: '#059669' };
  if (score >= 50) return { bg: 'rgba(245,158,11,0.12)', color: '#b45309' };
  return { bg: 'rgba(239,68,68,0.10)', color: '#dc2626' };
}

export default function HistoryPage() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { setAnalysisResult } = useAnalysisContext();
  const navigate = useNavigate();

  useEffect(() => {
    fetchHistory()
      .then(setRecords)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const handleView = (record) => {
    setAnalysisResult(record);
    navigate('/results');
  };

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    try {
      await deleteAnalysis(id);
      setRecords((prev) => prev.filter((r) => r.id !== id));
    } catch (err) {
      alert('Failed to delete: ' + err.message);
    }
  };

  return (
    <Container className="py-5">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div>
          <p className="section-eyebrow mb-1">All past runs</p>
          <h2 style={{ fontWeight: 800, letterSpacing: '-0.02em', margin: 0 }}>
            Analysis History
          </h2>
        </div>
        <button
          className="btn-analyze"
          style={{ width: 'auto' }}
          onClick={() => navigate('/')}
        >
          + New Analysis
        </button>
      </div>

      {loading && (
        <div className="text-center py-5">
          <Spinner animation="border" size="sm" style={{ color: 'var(--brand-accent)' }} />
        </div>
      )}

      {error && (
        <Alert variant="danger" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem' }}>
          {error}
        </Alert>
      )}

      {!loading && records.length === 0 && !error && (
        <div
          className="text-center py-5"
          style={{ color: 'var(--brand-muted)', fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}
        >
          No past analyses yet. Run your first one!
        </div>
      )}

      {records.length > 0 && (
        <div style={{ border: '1px solid var(--brand-border)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
          <Table hover className="mb-0" style={{ fontFamily: 'var(--font-display)', fontSize: '0.88rem' }}>
            <thead style={{ background: 'var(--brand-surface)', borderBottom: '1px solid var(--brand-border)' }}>
              <tr>
                {['Candidate', 'Job Title', 'Score', 'Matched', 'Missing', 'Date', ''].map((h) => (
                  <th
                    key={h}
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      color: 'var(--brand-muted)',
                      fontWeight: 400,
                      padding: '0.75rem 1rem',
                      border: 'none',
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {records.map((r) => {
                const badge = scoreBadgeVariant(r.matchScore);
                return (
                  <tr
                    key={r.id}
                    className="history-row"
                    onClick={() => handleView(r)}
                    style={{ cursor: 'pointer' }}
                  >
                    <td style={{ padding: '0.9rem 1rem', verticalAlign: 'middle', fontWeight: 600 }}>
                      {r.candidateName || '—'}
                    </td>
                    <td style={{ padding: '0.9rem 1rem', verticalAlign: 'middle', color: 'var(--brand-muted)' }}>
                      {r.jobTitle || '—'}
                    </td>
                    <td style={{ padding: '0.9rem 1rem', verticalAlign: 'middle' }}>
                      <span
                        style={{
                          background: badge.bg,
                          color: badge.color,
                          borderRadius: 100,
                          padding: '0.25rem 0.75rem',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.78rem',
                        }}
                      >
                        {r.matchScore}%
                      </span>
                    </td>
                    <td style={{ padding: '0.9rem 1rem', verticalAlign: 'middle', color: '#059669', fontFamily: 'var(--font-mono)', fontSize: '0.82rem' }}>
                      {r.matchedSkills?.length ?? 0}
                    </td>
                    <td style={{ padding: '0.9rem 1rem', verticalAlign: 'middle', color: '#dc2626', fontFamily: 'var(--font-mono)', fontSize: '0.82rem' }}>
                      {r.missingSkills?.length ?? 0}
                    </td>
                    <td style={{ padding: '0.9rem 1rem', verticalAlign: 'middle', color: 'var(--brand-muted)', fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }}>
                      {r.analyzedAt ? new Date(r.analyzedAt).toLocaleDateString() : '—'}
                    </td>
                    <td style={{ padding: '0.9rem 1rem', verticalAlign: 'middle' }}>
                      <button
                        onClick={(e) => handleDelete(r.id, e)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: '#9ca3af',
                          cursor: 'pointer',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.75rem',
                          padding: '0.2rem 0.5rem',
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </Table>
        </div>
      )}
    </Container>
  );
}
