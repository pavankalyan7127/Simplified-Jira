import React from 'react'

export default function CurrentWorkCycle(){
  return (
    <div className="bg-white rounded-lg p-5 card-shadow">
      <h3 className="text-slate-700 font-semibold">Current Work Cycle</h3>
      <div className="mt-3 text-sm text-slate-500">
        <div className="flex justify-between"><div className="font-medium text-slate-600">Q2 Launch Cycle</div><div className="text-xs text-slate-400">End: Oct 28</div></div>
        <div className="mt-3 text-red-500 font-medium">5 Days Remaining</div>
        <div className="mt-3 bg-slate-100 rounded-full h-2 w-full overflow-hidden">
          <div className="h-2 rounded-full bg-blue-300" style={{width:'40%'}}></div>
        </div>

        <div className="mt-4 flex gap-3">
          <button className="flex-1 py-2 rounded-md border border-slate-200">View Details</button>
          <button className="flex-1 py-2 rounded-md bg-blue-600 text-white">+ Add Task</button>
        </div>
      </div>
    </div>
  )
}