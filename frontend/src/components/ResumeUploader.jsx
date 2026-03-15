import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';

export default function ResumeUploader({ file, onFileAccepted }) {
  const onDrop = useCallback(
    (accepted) => {
      if (accepted.length > 0) onFileAccepted(accepted[0]);
    },
    [onFileAccepted]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024, // 5 MB
  });

  return (
    <div
      {...getRootProps()}
      className={`drop-zone ${isDragActive ? 'active' : ''} ${file ? 'has-file' : ''}`}
    >
      <input {...getInputProps()} />

      <div className="drop-icon">
        {file ? '✅' : '📄'}
      </div>

      {file ? (
        <>
          <p className="mb-1" style={{ fontWeight: 600, fontSize: '0.9rem' }}>
            Resume uploaded
          </p>
          <div className="file-pill">
            <span>📎</span>
            {file.name}
          </div>
          <p className="drop-label mt-2">Click or drop to replace</p>
        </>
      ) : (
        <>
          <p className="mb-1" style={{ fontWeight: 600, fontSize: '0.9rem' }}>
            {isDragActive ? 'Drop it here…' : 'Drop your resume PDF here'}
          </p>
          <p className="drop-label">or click to browse — PDF only, max 5 MB</p>
        </>
      )}
    </div>
  );
}
