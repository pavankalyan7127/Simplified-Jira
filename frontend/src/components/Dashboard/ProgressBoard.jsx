import React from 'react'

function TaskCard({title, date}){
  return (
    <div className="bg-white rounded-md p-3 border border-slate-100 flex items-start justify-between">
      <div>
        <div className="text-sm font-medium text-slate-700">{title}</div>
        <div className="text-xs text-slate-400 mt-1">{date}</div>
      </div>
      <div className="w-3 h-3 rounded-full bg-red-400 mt-1"></div>
    </div>
  )
}

export default function ProgressBoard(){
  return (
    <div className="bg-white rounded-lg p-5 card-shadow">
      <div className="flex items-center justify-between">
        <h3 className="text-slate-700 font-semibold">Progress Board</h3>
        <div className="text-xs text-slate-400">To Do <span className="ml-2 bg-slate-100 px-2 py-1 rounded-full text-xs">15</span></div>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="col-span-1 md:col-span-1">
          <div className="bg-slate-50 rounded-md p-3 space-y-3 h-full">
            <TaskCard title="Design Homepage Mockup" date="Oct 25" />
            <TaskCard title="API Integration" date="Oct 24" />
          </div>
        </div>
        <div className="col-span-2 md:col-span-2 bg-white rounded-md border border-dashed border-slate-100" style={{minHeight:220}}>
          {/* large empty area (right side) */}
        </div>
      </div>
    </div>
  )
}