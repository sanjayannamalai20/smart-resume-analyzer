import React from 'react';
import { Form } from 'react-bootstrap';

const PLACEHOLDER = `Paste the full job description here…

Example:
We are looking for a Senior Java Developer with experience in Spring Boot, 
React, REST APIs, MySQL, and Docker. Knowledge of Kubernetes and AWS is a plus.`;

export default function JobDescInput({ value, onChange }) {
  const wordCount = value.trim() ? value.trim().split(/\s+/).length : 0;

  return (
    <div>
      <Form.Control
        as="textarea"
        rows={9}
        placeholder={PLACEHOLDER}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ resize: 'vertical', fontFamily: 'var(--font-display)', fontSize: '0.88rem' }}
      />
      <div
        className="d-flex justify-content-between mt-1"
        style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)', color: 'var(--brand-muted)' }}
      >
        <span>{wordCount} words</span>
        <span>{wordCount < 50 ? 'Add more detail for better results' : '✓ Good amount of detail'}</span>
      </div>
    </div>
  );
}
