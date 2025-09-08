import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import axios from 'axios';

const Section = ({ title, children }) => (
  <section style={{ marginBottom: 20 }}>
    <h4 style={{ margin: '0 0 8px', color: '#5b21b6' }}>{title}</h4>
    <div style={{ color: '#111827' }}>{children}</div>
  </section>
);

const Chip = ({ children }) => (
  <span style={{ display: 'inline-block', padding: '6px 10px', margin: '4px', background: '#faf5ff', color: '#5b21b6', borderRadius: 999 }}>{children}</span>
);

const ResumeDetails = ({ resumeId, onClose, sampleData = null }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      setError(null);
      setLoading(true);
      try {
        if (sampleData) {
          if (mounted) setData(sampleData);
        } else if (resumeId) {
          const resp = await axios.get(`http://localhost:8000/api/resumes/${resumeId}`);
          if (mounted) setData(resp.data.gemini_parsed || resp.data);
        }
      } catch (err) {
        console.error(err);
        if (mounted) setError('Failed to load resume details');
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    return () => { mounted = false; };
  }, [resumeId, sampleData]);

  if (loading) return <div className="card"><div style={{ padding: 24 }}>Loading...</div></div>;
  if (error) return <div className="card"><div style={{ padding: 24 }}>{error}<div style={{ marginTop: 12 }}><button className="btn" onClick={onClose}>Close</button></div></div></div>;
  if (!data) return null;

  const {
    name, email, phone, linkedin_url, portfolio_url, summary,
    work_experience = [], education = [], technical_skills = [], soft_skills = [], resume_rating, improvement_areas, upskill_suggestions = []
  } = data;

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ maxWidth: 900 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 1.25rem', borderBottom: '1px solid #e6e6f0' }}>
          <div>
            <div style={{ fontSize: 18, fontWeight: 700 }}>{name || 'Unnamed'}</div>
            <div style={{ color: '#6b7280', marginTop: 6 }}>{email || '—'} · {phone || '—'}</div>
            <div style={{ marginTop: 6 }}>
              {linkedin_url ? <a href={linkedin_url} target="_blank" rel="noreferrer">LinkedIn</a> : null}
              {portfolio_url ? <span style={{ marginLeft: 10 }}><a href={portfolio_url} target="_blank" rel="noreferrer">Portfolio</a></span> : null}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 12, color: '#374151' }}>Rating</div>
            <div style={{ marginTop: 6 }}><strong style={{ fontSize: 18 }}>{typeof resume_rating === 'number' ? `${resume_rating}/10` : 'N/A'}</strong></div>
            <div style={{ marginTop: 8 }}><button className="btn btn-secondary" onClick={onClose}>Close</button></div>
          </div>
        </div>

        <div style={{ padding: '1rem 1.25rem' }}>
          <Section title="Summary">{summary || 'No summary provided.'}</Section>

          <Section title="Technical Skills">
            {technical_skills.length ? technical_skills.map((s,i)=>(<Chip key={i}>{s}</Chip>)) : 'N/A'}
          </Section>

          <Section title="Soft Skills">
            {soft_skills.length ? soft_skills.map((s,i)=>(<Chip key={i}>{s}</Chip>)) : 'N/A'}
          </Section>

          <Section title="Work Experience">
            {work_experience.length ? (
              work_experience.map((w, idx) => (
                <div key={idx} style={{ marginBottom: 12 }}>
                  <div style={{ fontWeight: 700 }}>{w.role || 'Role'} <span style={{ color: '#6b7280', fontWeight: 500 }}>@ {w.company || 'Company'}</span></div>
                  <div style={{ color:'#6b7280', fontSize: 13 }}>{w.duration || 'Duration not provided'}</div>
                  {w.description && w.description.length ? (<ul style={{ marginTop: 8 }}>{w.description.map((d,i)=>(<li key={i} style={{ marginBottom: 6 }}>{d}</li>))}</ul>) : null}
                </div>
              ))
            ) : 'Not provided'}
          </Section>

          <Section title="Education">
            {education.length ? (
              education.map((e, idx) => (
                <div key={idx} style={{ marginBottom: 8 }}>
                  <div style={{ fontWeight: 700 }}>{e.degree || ''}</div>
                  <div style={{ color:'#6b7280' }}>{e.institution} · {e.graduation_year || ''}</div>
                </div>
              ))
            ) : 'Not provided'}
          </Section>

          <Section title="Improvement Areas">
            {improvement_areas || 'No improvement suggestions provided.'}
          </Section>

          <Section title="Upskill Suggestions">
            {upskill_suggestions.length ? upskill_suggestions.map((u,i)=>(<Chip key={i}>{u}</Chip>)) : 'No suggestions'}
          </Section>
        </div>
      </div>
    </div>
  );
};

ResumeDetails.propTypes = {
  resumeId: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  onClose: PropTypes.func.isRequired,
  sampleData: PropTypes.object
};

ResumeDetails.defaultProps = { resumeId: null, sampleData: null };

export default ResumeDetails;
