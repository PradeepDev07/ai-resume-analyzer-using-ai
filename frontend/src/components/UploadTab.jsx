import React from 'react'
import { apiFetch, API_BASE } from '../lib/api'
import ResumeView from './ResumeView'
import { Button } from './ui/button'
import { toast } from 'sonner'

function Spinner() {
  return (
    <div className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-gray-300 border-t-blue-600" />
  )
}

export default function UploadTab() {
  const [file, setFile] = React.useState(null)
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState('')
  const [result, setResult] = React.useState(null)
  const [details, setDetails] = React.useState(null)
  const [previewUrl, setPreviewUrl] = React.useState('')

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
  setResult(null)
  setDetails(null)
    if (!file) { setError('Please choose a PDF resume.'); return }
    const form = new FormData()
    form.append('file', file)
    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}/api/resumes/upload`, { method: 'POST', body: form })
      if (!res.ok) {
        const j = await res.json().catch(() => ({}))
        throw new Error(j.detail || `Upload failed (${res.status})`)
      }
      const data = await res.json()
      setResult(data)
      if (data?.id) {
        // fetch details to display a nice formatted view
        const d = await apiFetch(`/api/resumes/${data.id}`)
        setDetails(d)
        toast.success('Resume analyzed successfully')
      }
    } catch (err) {
      setError(err.message || 'Upload failed')
      toast.error(err.message || 'Upload failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="p-4 border rounded-lg bg-gray-50">
          <label className="block text-sm font-medium text-gray-700 mb-2">PDF Resume</label>
          <input
            type="file"
            accept="application/pdf"
            onChange={(e) => {
              const f = e.target.files?.[0] || null
              setFile(f)
              if (previewUrl) URL.revokeObjectURL(previewUrl)
              setPreviewUrl(f ? URL.createObjectURL(f) : '')
            }}
            className="block w-full text-sm text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
          />
        </div>
        <div className="flex items-center gap-3">
          <Button type="submit" disabled={loading} className="gap-2">
            {loading && <Spinner />} Upload & Analyze
          </Button>
          <span className="text-xs text-gray-500">Backend: {API_BASE}</span>
        </div>
      </form>

      {error && (
        <div className="p-3 rounded-md border border-red-200 bg-red-50 text-red-700 text-sm">{error}</div>
      )}

      {result && (
        <div className="p-4 border rounded-lg space-y-3">
          <h3 className="text-lg font-semibold">Upload Result</h3>
          <pre className="text-xs bg-gray-50 p-2 rounded border overflow-auto">{JSON.stringify(result, null, 2)}</pre>
          {details && (
            <div className="pt-2 border-t">
              <h4 className="font-semibold mb-2">Analysis</h4>
              <ResumeView data={details} />
            </div>
          )}
        </div>
      )}

      {previewUrl && (
        <div className="p-4 border rounded-lg">
          <h3 className="text-lg font-semibold mb-2">PDF Preview</h3>
          <iframe src={previewUrl} className="w-full h-96 border rounded" title="PDF Preview" />
        </div>
      )}
    </div>
  )
}
