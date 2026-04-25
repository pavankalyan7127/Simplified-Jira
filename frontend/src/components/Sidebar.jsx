import React from 'react'
import { NavLink } from 'react-router-dom'

function IconLogo(){
  return (
    <div className="flex items-center gap-2">
      <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">SJ</div>
      <span className="text-lg font-semibold text-slate-700">Simplified Jira</span>
    </div>
  )
}

export default function Sidebar(){
  return (
    <aside className="w-64 bg-white border-r border-slate-100 h-screen sticky top-0 p-6 flex flex-col gap-6 card-shadow">
      <IconLogo />
      <NavLink to={"/homepage"}>
          <button className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300">
            Back to Home Page
          </button>
        </NavLink>      <div>
        <label className="text-xs text-slate-400 uppercase">Quick Actions</label>
        <div className="mt-2 flex flex-col gap-2">
          <button className="text-left bg-blue-100 px-3 py-2 rounded-md text-sm">+ New Task</button>
          <button className="text-left bg-blue-100 px-3 py-2 rounded-md text-sm">+ New Cycle</button>
        </div>
      </div>

      <nav className="mt-6">
        <NavLink to="/dashboard" className={({isActive})=>`block py-2 text-sm rounded-md ${isActive? 'bg-blue-50 text-blue-600' : 'text-slate-600 hover:bg-slate-50'}`}>
          Dashboard
        </NavLink>
        <NavLink to="/projecttodolist" className={({isActive})=>`block py-2 mt-1 text-sm rounded-md ${isActive? 'bg-blue-50 text-blue-600' : 'text-slate-600 hover:bg-slate-50'}`}>
          To-Do List <br />(Product backlog)
        </NavLink>
        <NavLink to="/WorkCycleBoard" className={({isActive})=>`block py-2 mt-1 text-sm rounded-md ${isActive? 'bg-blue-50 text-blue-600' : 'text-slate-600 hover:bg-slate-50'}`}>
          Work Flow Cycle <br />(Sprint Management)
        </NavLink>
        <NavLink to="/settings" className={({isActive})=>`block py-2 mt-1 text-sm rounded-md ${isActive? 'bg-blue-50 text-blue-600' : 'text-slate-600 hover:bg-slate-50'}`}>
          Settings
        </NavLink>
      </nav>

      <div className="mt-auto">
        <label className="text-xs text-slate-400 uppercase">Team Members</label>
        <ul className="mt-3 flex flex-col gap-3">
          {['Sarah Harris','John White','Emma Martinez','Mike Kim'].map((n,i)=> (
            <li key={i} className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 text-sm">{n.split(' ').map(s=>s[0]).slice(0,2).join('')}</div>
              <div className="text-sm">
                <div className="font-medium text-slate-700">{n}</div>
                <div className="text-xs text-slate-400">Designer</div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      
    </aside>
  )
}