import React from 'react'

export default function ProjectOverview(){
  return (
    <div className="bg-white rounded-lg p-5 card-shadow">
      <div className="flex items-center justify-between">
        <h3 className="text-slate-700 font-semibold">Project Overview</h3>
        <div className="text-blue-600 font-medium">3</div>
      </div>

      <div className="mt-4 text-sm text-slate-500">
        <div className="flex justify-between"><div>Active Projects</div><div className="text-slate-600">3</div></div>
        <div className="flex justify-between mt-2"><div>Total Tasks</div><div className="text-slate-600">45</div></div>
        <div className="flex justify-between mt-2"><div>Completed</div><div className="text-slate-600">20</div></div>

        <div className="mt-4 bg-slate-100 rounded-full h-2 w-full overflow-hidden">
          <div className="h-2 rounded-full bg-blue-300" style={{width:'65%'}}></div>
        </div>
        <div className="text-xs text-slate-400 mt-2">65% Completion</div>
      </div>
    </div>
  )
}