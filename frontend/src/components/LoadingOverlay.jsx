import React from 'react';

export default function LoadingOverlay({ message = 'Analyzing resume…' }) {
  return (
    <div className="loading-overlay">
      <div className="spinner-ring" />
      <p>{message}</p>
    </div>
  );
}
