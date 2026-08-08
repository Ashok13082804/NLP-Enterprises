import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Header from './Header'
import Sidebar from './Sidebar'

export default function DashboardLayout() {
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <div className="min-h-screen bg-[#07070f] text-slate-200 flex flex-col font-sans antialiased overflow-hidden selection:bg-indigo-500/30 selection:text-white">
      {/* Header */}
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      {/* Main Content Area: Sidebar + Page */}
      <div className="flex-1 flex overflow-hidden">
        <Sidebar
          selectedCategoryId={selectedCategoryId}
          onSelectCategory={(id) => setSelectedCategoryId(id)}
        />

        <main className="flex-1 overflow-y-auto bg-particles p-6 custom-scrollbar">
          <Outlet context={{ selectedCategoryId, setSelectedCategoryId, searchQuery, setSearchQuery }} />
        </main>
      </div>
    </div>
  )
}
