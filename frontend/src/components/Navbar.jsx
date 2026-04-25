import React from 'react'

export default function Navbar(){
  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-transparent">
      <div className="flex items-center gap-4">
        <h2 className="text-slate-600 font-semibold">Dashboard</h2>
        <div className="text-xs text-slate-400">Overview of project metrics</div>
      </div>

      <div className="flex items-center gap-4">
        <input className="hidden md:block border border-slate-200 rounded-full px-3 py-2 text-sm bg-white" placeholder="Search" />
        <button className="p-2 rounded-full bg-slate-50 border border-slate-100">⟳</button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">AJ</div>
          <div className="text-sm text-slate-600">Alex Johnson</div>
        </div>
      </div>
    </header>
  )
}