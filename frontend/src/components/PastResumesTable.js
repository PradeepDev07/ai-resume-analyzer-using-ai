import React, { useState, useEffect } from 'react';
import axios from 'axios';

const PastResumesTable = ({ onViewDetails }) => {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchResumes = async () => {
      try {
        setLoading(true);
        console.log('Fetching resumes from:', 'http://localhost:8000/api/resumes/');
        const response = await axios.get('http://localhost:8000/api/resumes/', {
          timeout: 10000,
        });
        console.log('Fetched resumes:', response.data);
        setResumes(response.data);
        setError(null);
      } catch (error) {
        console.error('Error fetching resumes:', error);
        if (error.response) {
          console.error('Server responded with error:', error.response.status, error.response.data);
          setError(`Server Error: ${error.response.status}`);
        } else if (error.request) {
          console.error('No response received. Backend might not be running.');
          setError('No response from server. Check if backend is running.');
        } else {
          setError('Failed to load resumes.');
        }
      } finally {
        setLoading(false);
      }
    };
    fetchResumes();
  }, []);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getRatingColor = (rating) => {
    if (rating >= 8) return 'status-success';
    if (rating >= 6) return 'status-warning';
    return 'status-error';
  };

  if (loading) {
    return (
      <div className="card">
        <div className="text-center">
          <div className="loading-spinner" style={{ width: '40px', height: '40px' }}></div>
          <p className="mt-2">Loading resumes...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card">
        <div className="text-center">
          <div className="status-badge status-error">❌ {error}</div>
          <button className="btn btn-primary mt-3" onClick={() => window.location.reload()}>
            🔄 Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-header">
        <h2 className="card-title">📊 Resume Analysis History</h2>
        <p className="card-subtitle">View all your previously analyzed resumes</p>
      </div>

      {resumes.length === 0 ? (
        <div className="text-center" style={{ padding: '3rem' }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📄</div>
          <h3>No resumes found</h3>
          <p className="text-secondary">Upload your first resume to get started!</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>📄 File Name</th>
                <th>📅 Upload Date</th>
                <th>👤 Name</th>
                <th>📧 Email</th>
                <th>⭐ Rating</th>
                <th>🔍 Actions</th>
              </tr>
            </thead>
            <tbody>
              {resumes.map((resume) => (
                <tr key={resume.id}>
                  <td>#{resume.id}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <span>📄</span>
                      <span style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {resume.file_name}
                      </span>
                    </div>
                  </td>
                  <td>{formatDate(resume.uploaded_at)}</td>
                  <td>{resume.name || 'N/A'}</td>
                  <td>{resume.email || 'N/A'}</td>
                  <td>
                    {resume.resume_rating ? (
                      <span className={`status-badge ${getRatingColor(resume.resume_rating)}`}>
                        ⭐ {resume.resume_rating}/10
                      </span>
                    ) : (
                      'N/A'
                    )}
                  </td>
                  <td>
                    <button
                      className="btn btn-primary"
                      onClick={() => onViewDetails(resume.id)}
                    >
                      👁️ View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {resumes.length > 0 && (
        <div className="text-center mt-3">
          <p className="text-secondary">
            Showing {resumes.length} resume{resumes.length !== 1 ? 's' : ''}
          </p>
          <div style={{ marginTop: '0.5rem' }}>
            <button
              className="btn btn-outline"
              onClick={async () => {
                try {
                  const resp = await axios.get('http://localhost:8000/api/admin/dump-db', { responseType: 'blob', timeout: 60000 });
                  const blob = new Blob([resp.data], { type: 'application/sql' });
                  const url = window.URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = 'resume_analyzer_dump.sql';
                  document.body.appendChild(a);
                  a.click();
                  a.remove();
                  window.URL.revokeObjectURL(url);
                } catch (err) {
                  console.error('Failed to download DB dump', err);
                  alert('Failed to download DB dump. Check backend logs.');
                }
              }}
            >
              ⤓ Download SQL Dump
            </button>
            <button
              className="btn btn-outline ml-2"
              style={{ marginLeft: '0.5rem' }}
              onClick={async () => {
                // clear browser local storage
                if (window.confirm('Clear localStorage in browser? This cannot be undone.')) {
                  localStorage.clear();
                  window.alert('localStorage cleared.');
                }
              }}
            >
              🧹 Clear localStorage
            </button>
            <button
              className="btn btn-outline ml-2"
              style={{ marginLeft: '0.5rem' }}
              onClick={async () => {
                if (!window.confirm('Request server to remove frontend build directory?')) return;
                try {
                  await axios.post('http://localhost:8000/api/admin/clear-build', {}, { timeout: 20000 });
                  window.alert('Server build directory removal requested.');
                } catch (err) {
                  console.error('Failed to request build clear', err);
                  window.alert('Failed to request build clear. Check backend.');
                }
              }}
            >
              🗑️ Clear build dir
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PastResumesTable;
