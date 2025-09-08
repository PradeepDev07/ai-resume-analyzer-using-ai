import React, { useState, useCallback } from 'react';
import axios from 'axios';

const ResumeUploader = () => {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type === 'application/pdf') {
      setFile(selectedFile);
    } else {
      alert('Please select a valid PDF file.');
    }
  };

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.type === 'application/pdf') {
      setFile(droppedFile);
    } else {
      alert('Please drop a valid PDF file.');
    }
  }, []);

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);
    try {
      console.log('Attempting to upload to:', 'http://localhost:8000/api/resumes/upload');
      const response = await axios.post('http://localhost:8000/api/resumes/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        timeout: 60000, // 60 second timeout for file processing
      });
      console.log('Upload successful:', response.data);
      setResult(response.data);
    } catch (error) {
      console.error('Upload error:', error);
      let errorMessage = 'Network Error';

      if (error.response) {
        // Server responded with error status
        errorMessage = `Server Error: ${error.response.status} - ${error.response.data?.detail || 'Unknown error'}`;
      } else if (error.request) {
        // Request was made but no response received
        errorMessage = 'No response from server. Check if backend is running on http://localhost:8000';
      } else {
        // Something else happened
        errorMessage = `Request setup error: ${error.message}`;
      }

      setResult({ error: errorMessage, details: error.toString() });
    }
    setLoading(false);
  };

  const clearFile = () => {
    setFile(null);
    setResult(null);
  };

  return (
    <div className="card">
      <div className="card-header">
        <h2 className="card-title">📄 Upload Resume for Analysis</h2>
        <p className="card-subtitle">Upload your resume in PDF format to get AI-powered analysis and improvement suggestions</p>
      </div>

      {/* File Upload Area */}
      <div
        className={`file-upload-area ${dragOver ? 'dragover' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => document.getElementById('file-input').click()}
      >
        <div className="file-upload-icon">📎</div>
        <div className="file-upload-text">
          {file ? `Selected: ${file.name}` : 'Drop your PDF resume here or click to browse'}
        </div>
        <div className="file-upload-hint">
          Supports PDF files up to 10MB
        </div>
        <input
          id="file-input"
          type="file"
          accept=".pdf"
          onChange={handleFileChange}
          className="file-input"
        />
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 justify-center">
        <button
          className="btn btn-primary"
          onClick={handleUpload}
          disabled={loading || !file}
        >
          {loading ? (
            <>
              <div className="loading-spinner"></div>
              Analyzing Resume...
            </>
          ) : (
            <>
              🚀 Analyze Resume
            </>
          )}
        </button>
        {file && (
          <button className="btn btn-outline" onClick={clearFile}>
            🗑️ Clear File
          </button>
        )}
      </div>

      {/* Results */}
      {result && (
        <div className="analysis-results">
          {result.error ? (
            <div className="status-badge status-error">
              ❌ {result.error}
            </div>
          ) : (
            <div className="status-badge status-success">
              ✅ Resume analyzed successfully!
            </div>
          )}
          <pre style={{ whiteSpace: 'pre-wrap', fontSize: '0.9rem', marginTop: '1rem' }}>
            {JSON.stringify(result, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
};

export default ResumeUploader;
