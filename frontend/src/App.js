import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import './App.css';
import ResumeUploader from './components/ResumeUploader';
import PastResumesTable from './components/PastResumesTable';
import ResumeDetails from './components/ResumeDetails';
import ResumePreview from './components/ResumePreview';

function App() {
  return (
    <Router>
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">📄 Resume Analyzer</h1>
          <p className="app-subtitle">AI-Powered Resume Analysis & Career Insights</p>
        </div>
      </header>

      {/* Navigation */}
      <div className="nav-container">
        <nav className="nav-tabs">
          <Link to="/" className="nav-tab">📤 Resume Analysis</Link>
          <Link to="/history" className="nav-tab">📊 Historical Viewer</Link>
        </nav>
      </div>

      {/* Main Content */}
      <main className="main-content">
        <Routes>
          <Route path="/" element={<div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}><ResumeUploader /><div style={{ minWidth: '220px' }}><ResumePreview /></div></div>} />
          <Route path="/history" element={<PastResumesTable onViewDetails={(id) => window.location.href = `/details/${id}`} />} />
          <Route path="/details/:id" element={<ResumeDetailsWrapper />} />
        </Routes>
      </main>
    </div>
    </Router>
  );
}

function ResumeDetailsWrapper() {
  const navigate = useNavigate();
  // extract id from path
  const id = window.location.pathname.split('/').pop();
  const handleClose = () => navigate('/history');
  return <ResumeDetails resumeId={id} onClose={handleClose} />;
}

export default App;
