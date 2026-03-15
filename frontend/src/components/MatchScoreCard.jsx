import React, { useEffect, useState } from 'react';
import { Card } from 'react-bootstrap';

function getColor(score) {
  if (score >= 75) return '#10b981';
  if (score >= 50) return '#f59e0b';
  return '#ef4444';
}

function getLabel(score) {
  if (score >= 80) return 'Excellent Match';
  if (score >= 65) return 'Good Match';
  if (score >= 50) return 'Partial Match';
  return 'Low Match';
}

export default function MatchScoreCard({ score = 0 }) {
  const [displayed, setDisplayed] = useState(0);

  // Animate the number counting up
  useEffect(() => {
    let frame;
    const duration = 1200;
    const start = performance.now();
    const animate = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayed(Math.round(eased * score));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [score]);

  const radius = 68;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (displayed / 100) * circumference;
  const color = getColor(score);

  return (
    <Card className="h-100 fade-up fade-up-1">
      <Card.Body className="d-flex flex-column align-items-center justify-content-center py-4">
        <p className="section-eyebrow mb-3">Match Score</p>

        <div className="score-ring-wrap">
          <svg width="160" height="160" viewBox="0 0 160 160">
            {/* Track */}
            <circle
              cx="80" cy="80" r={radius}
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="10"
            />
            {/* Progress arc */}
            <circle
              cx="80" cy="80" r={radius}
              fill="none"
              stroke={color}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              style={{ transition: 'stroke-dashoffset 0.05s linear' }}
            />
          </svg>
          <div className="score-text">
            <span className="score-number" style={{ color }}>
              {displayed}%
            </span>
            <span className="score-label">match</span>
          </div>
        </div>

        <div
          className="mt-3 px-3 py-1 rounded-pill"
          style={{
            background: `${color}18`,
            color,
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            border: `1px solid ${color}30`,
          }}
        >
          {getLabel(score)}
        </div>
      </Card.Body>
    </Card>
  );
}
