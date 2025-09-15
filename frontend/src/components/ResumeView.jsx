import React from 'react'

export default function ResumeView({ data }) {
  if (!data) return null
  const parsed = data.gemini_parsed || data

  return (
    <div className="space-y-4">
      <section>
        <h4 className="font-semibold mb-2">Candidate</h4>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div><span className="text-gray-500">Name:</span> {parsed.name || '-'}</div>
          <div><span className="text-gray-500">Email:</span> {parsed.email || '-'}</div>
          <div><span className="text-gray-500">Phone:</span> {parsed.phone || '-'}</div>
          <div><span className="text-gray-500">LinkedIn:</span> {parsed.linkedin_url || '-'}</div>
          <div><span className="text-gray-500">Portfolio:</span> {parsed.portfolio_url || '-'}</div>
          <div><span className="text-gray-500">Rating:</span> {parsed.resume_rating ?? '-'}</div>
        </div>
      </section>

      <section>
        <h4 className="font-semibold mb-2">Summary</h4>
        <p className="text-sm text-gray-800 whitespace-pre-wrap">{parsed.summary || '-'}</p>
      </section>

      <section>
        <h4 className="font-semibold mb-2">Technical Skills</h4>
        <div className="flex flex-wrap gap-2">
          {(parsed.technical_skills || []).map((s, i) => (
            <span key={i} className="px-2 py-1 text-xs bg-blue-50 text-blue-700 rounded-md border border-blue-100">{s}</span>
          ))}
          {(!parsed.technical_skills || parsed.technical_skills.length === 0) && <span className="text-sm text-gray-500">-</span>}
        </div>
      </section>

      <section>
        <h4 className="font-semibold mb-2">Soft Skills</h4>
        <div className="flex flex-wrap gap-2">
          {(parsed.soft_skills || []).map((s, i) => (
            <span key={i} className="px-2 py-1 text-xs bg-gray-100 text-gray-800 rounded-md border">{s}</span>
          ))}
          {(!parsed.soft_skills || parsed.soft_skills.length === 0) && <span className="text-sm text-gray-500">-</span>}
        </div>
      </section>

      {Array.isArray(parsed.work_experience) && parsed.work_experience.length > 0 && (
        <section>
          <h4 className="font-semibold mb-2">Work Experience</h4>
          <div className="space-y-3">
            {parsed.work_experience.map((w, idx) => (
              <div key={idx} className="p-3 border rounded-md">
                <div className="font-medium">{w.role} @ {w.company}</div>
                <div className="text-xs text-gray-500 mb-1">{w.duration}</div>
                <ul className="list-disc pl-5 text-sm text-gray-800">
                  {(w.description || []).map((d, i) => <li key={i}>{d}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {Array.isArray(parsed.education) && parsed.education.length > 0 && (
        <section>
          <h4 className="font-semibold mb-2">Education</h4>
          <div className="space-y-2 text-sm">
            {parsed.education.map((e, i) => (
              <div key={i} className="p-3 border rounded-md">
                <div className="font-medium">{e.degree} - {e.institution}</div>
                <div className="text-xs text-gray-500">{e.graduation_year || ''}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {parsed.improvement_areas && (
        <section>
          <h4 className="font-semibold mb-2">Improvement Areas</h4>
          <p className="text-sm text-gray-800 whitespace-pre-wrap">{parsed.improvement_areas}</p>
        </section>
      )}

      {Array.isArray(parsed.upskill_suggestions) && parsed.upskill_suggestions.length > 0 && (
        <section>
          <h4 className="font-semibold mb-2">Upskill Suggestions</h4>
          <ul className="list-disc pl-5 text-sm text-gray-800">
            {parsed.upskill_suggestions.map((u, i) => <li key={i}>{u}</li>)}
          </ul>
        </section>
      )}
    </div>
  )
}
