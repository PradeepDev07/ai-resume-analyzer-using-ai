import React from 'react'
import { apiFetch } from '../lib/api'
import ResumeDetailModal from './ResumeDetailModal'
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from './ui/table'

function SkeletonRow() {
  return (
    <tr className="animate-pulse">
      <td className="p-3"><div className="h-4 bg-gray-200 rounded w-24" /></td>
      <td className="p-3"><div className="h-4 bg-gray-200 rounded w-32" /></td>
      <td className="p-3"><div className="h-4 bg-gray-200 rounded w-40" /></td>
      <td className="p-3"><div className="h-4 bg-gray-200 rounded w-16" /></td>
      <td className="p-3"><div className="h-8 bg-gray-200 rounded w-20" /></td>
    </tr>
  )
}

export default function HistoryTab() {
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState('')
  const [rows, setRows] = React.useState([])
  const [selectedId, setSelectedId] = React.useState(null)
  const [page, setPage] = React.useState(1)
  const pageSize = 8

  React.useEffect(() => {
    let mounted = true
    ;(async () => {
  try {
    const data = await apiFetch('/api/resumes/')
    if (mounted) setRows(data.sort((a,b)=> (b.id - a.id)))
      } catch (e) {
        if (mounted) setError(e.message || 'Failed to fetch resumes')
      } finally {
        if (mounted) setLoading(false)
      }
    })()
    return () => { mounted = false }
  }, [])

  const totalPages = Math.max(1, Math.ceil(rows.length / pageSize))
  const start = (page - 1) * pageSize
  const current = rows.slice(start, start + pageSize)

  return (
    <div className="space-y-4">
      {error && <div className="p-3 rounded-md border border-red-200 bg-red-50 text-red-700 text-sm">{error}</div>}
      <div className="overflow-x-auto border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>File</TableHead>
              <TableHead>Name/Email</TableHead>
              <TableHead>Rating</TableHead>
              <TableHead>Uploaded</TableHead>
              <TableHead>Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              Array.from({ length: 5 }).map((_,i) => <SkeletonRow key={i} />)
            ) : (
              rows.length ? current.map(r => (
                <TableRow key={r.id}>
                  <TableCell>{r.id}</TableCell>
                  <TableCell>{r.file_name}</TableCell>
                  <TableCell>
                    <div className="text-gray-900 font-medium">{r.name || '-'}</div>
                    <div className="text-gray-500">{r.email || ''}</div>
                  </TableCell>
                  <TableCell>{r.resume_rating ?? '-'}</TableCell>
                  <TableCell>{r.uploaded_at ? new Date(r.uploaded_at).toLocaleString() : '-'}</TableCell>
                  <TableCell>
                    <button
                      onClick={() => setSelectedId(r.id)}
                      className="px-3 py-1.5 rounded-md bg-blue-600 text-white hover:bg-blue-700"
                    >Details</button>
                  </TableCell>
                </TableRow>
              )) : (
                <TableRow>
                  <TableCell colSpan={6} className="p-6 text-center text-gray-500">No resumes yet. Upload one to get started.</TableCell>
                </TableRow>
              )
            )}
          </TableBody>
        </Table>
      </div>

      {!loading && rows.length > 0 && (
        <div className="flex items-center justify-between text-sm mt-2">
          <div className="text-gray-600">Page {page} of {totalPages}</div>
          <div className="flex gap-2">
            <button disabled={page <= 1} onClick={() => setPage(p => Math.max(1, p-1))} className="px-3 py-1.5 rounded-md border disabled:opacity-50">Prev</button>
            <button disabled={page >= totalPages} onClick={() => setPage(p => Math.min(totalPages, p+1))} className="px-3 py-1.5 rounded-md border disabled:opacity-50">Next</button>
          </div>
        </div>
      )}

      <ResumeDetailModal id={selectedId} onClose={() => setSelectedId(null)} />
    </div>
  )
}
