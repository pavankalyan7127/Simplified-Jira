import React from 'react'

export default function TeamPerformance(){
  return (
    <div className="bg-white rounded-lg p-5 card-shadow">
      <h3 className="text-slate-700 font-semibold">Team Performance</h3>
      <div className="mt-4 text-sm text-slate-500">
        <div className="flex justify-between"><div>Team Members</div><div className="text-slate-600">4</div></div>
        <div className="flex justify-between mt-2"><div>Avg. Completion</div><div className="text-slate-600">78%</div></div>
        <div className="flex justify-between mt-2"><div>On-Time Rate</div><div className="text-slate-600">92%</div></div>

        <div className="mt-3 bg-slate-100 rounded-full h-2 w-full overflow-hidden">
          <div className="h-2 rounded-full bg-blue-300" style={{width:'92%'}}></div>
        </div>
      </div>
    </div>
  )
}