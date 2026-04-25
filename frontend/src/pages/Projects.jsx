import React from 'react'

export default function Projects(){
  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-lg card-shadow">
        <h3 className="text-slate-700 font-semibold">Projects</h3>
        <p className="text-sm text-slate-500 mt-2">Create, view and manage projects. This page is a placeholder you can extend.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded-lg card-shadow">Project card placeholder</div>
        <div className="bg-white p-4 rounded-lg card-shadow">Project card placeholder</div>
      </div>
    </div>
  )
}