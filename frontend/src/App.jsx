import React from 'react'
import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom'
import UploadTab from './components/UploadTab'
import HistoryTab from './components/HistoryTab'
import { Card, CardContent } from './components/ui/card'
import { Toaster } from 'sonner'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
  <Toaster richColors position="top-right" />
        <header className="bg-white border-b">
          <div className="max-w-5xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-semibold">AI Resume Analyzer</h1>
              <nav className="flex gap-2">
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) => `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'}`}
                >Upload</NavLink>
                <NavLink
                  to="/history"
                  className={({ isActive }) => `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'}`}
                >History</NavLink>
              </nav>
            </div>
          </div>
        </header>

        <main className="max-w-5xl mx-auto px-4 py-6">
          <Card>
            <CardContent>
              <Routes>
                <Route path="/" element={<UploadTab />} />
                <Route path="/history" element={<HistoryTab />} />
              </Routes>
            </CardContent>
          </Card>
        </main>
      </div>
    </BrowserRouter>
  )
}
