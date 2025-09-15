import React from 'react'
import { apiFetch } from '../lib/api'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog'

export default function ResumeDetailModal({ id, onClose }) {
  const open = !!id
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState('')
  const [data, setData] = React.useState(null)

  React.useEffect(() => {
    if (!id) { setData(null); setError(''); return }
    let mounted = true
    setLoading(true)
    setError('')
    ;(async () => {
      try {
        const d = await apiFetch(`/api/resumes/${id}`)
        if (mounted) setData(d)
      } catch (e) {
        if (mounted) setError(e.message || 'Failed to load details')
      } finally {
        if (mounted) setLoading(false)
      }
    })()
    return () => { mounted = false }
  }, [id])

  return (
    <Dialog open={open} onOpenChange={(val) => { if (!val) onClose() }}>
      <DialogContent className="max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Resume Details #{id}</DialogTitle>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">Close</button>
        </DialogHeader>
        <div className="space-y-4">
          {loading && <div className="text-sm text-gray-600">Loading...</div>}
          {error && <div className="p-3 rounded-md border border-red-200 bg-red-50 text-red-700 text-sm">{error}</div>}
          {data && (
            <div className="space-y-4">
              <section>
                <h4 className="font-semibold mb-2">Candidate</h4>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div><span className="text-gray-500">Name:</span> {data.name || '-'}</div>
                  <div><span className="text-gray-500">Email:</span> {data.email || '-'}</div>
                  <div><span className="text-gray-500">Rating:</span> {data.resume_rating ?? '-'}</div>
                </div>
              </section>

              <section>
                <h4 className="font-semibold mb-2">Summary</h4>
                <p className="text-sm text-gray-800 whitespace-pre-wrap">{data.summary || '-'}</p>
              </section>

              <section>
                <h4 className="font-semibold mb-2">Technical Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {(data.technical_skills || []).map((s, i) => (
                    <span key={i} className="px-2 py-1 text-xs bg-blue-50 text-blue-700 rounded-md border border-blue-100">{s}</span>
                  ))}
                  {(!data.technical_skills || data.technical_skills.length === 0) && <span className="text-sm text-gray-500">-</span>}
                </div>
              </section>

              <section>
                <h4 className="font-semibold mb-2">Soft Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {(data.soft_skills || []).map((s, i) => (
                    <span key={i} className="px-2 py-1 text-xs bg-gray-100 text-gray-800 rounded-md border">{s}</span>
                  ))}
                  {(!data.soft_skills || data.soft_skills.length === 0) && <span className="text-sm text-gray-500">-</span>}
                </div>
              </section>

              {Array.isArray(data.work_experience) && data.work_experience.length > 0 && (
                <section>
                  <h4 className="font-semibold mb-2">Work Experience</h4>
                  <div className="space-y-3">
                    {data.work_experience.map((w, idx) => (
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

              {Array.isArray(data.education) && data.education.length > 0 && (
                <section>
                  <h4 className="font-semibold mb-2">Education</h4>
                  <div className="space-y-2 text-sm">
                    {data.education.map((e, i) => (
                      <div key={i} className="p-3 border rounded-md">
                        <div className="font-medium">{e.degree} - {e.institution}</div>
                        <div className="text-xs text-gray-500">{e.graduation_year || ''}</div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {data.improvement_areas && (
                <section>
                  <h4 className="font-semibold mb-2">Improvement Areas</h4>
                  <p className="text-sm text-gray-800 whitespace-pre-wrap">{data.improvement_areas}</p>
                </section>
              )}

              {Array.isArray(data.upskill_suggestions) && data.upskill_suggestions.length > 0 && (
                <section>
                  <h4 className="font-semibold mb-2">Upskill Suggestions</h4>
                  <ul className="list-disc pl-5 text-sm text-gray-800">
                    {data.upskill_suggestions.map((u, i) => <li key={i}>{u}</li>)}
                  </ul>
                </section>
              )}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
