import React from 'react'
import ProjectOverview from '../components/Dashboard/ProjectOverview'
import CurrentWorkCycle from '../components/Dashboard/CurrentWorkCycle'
import TeamPerformance from '../components/Dashboard/TeamPerformance'
import ProgressBoard from '../components/Dashboard/ProgressBoard'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'

export default function Dashboard(){
  return (
    <div className="min-h-screen flex">
        <Sidebar /> 
        <div className="flex-1 flex flex-col">
            <Navbar /> 
            <div className="space-y-6 px-7">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <ProjectOverview />
                    <CurrentWorkCycle />
                    <TeamPerformance />
                </div>
                <ProgressBoard />
            </div>
        </div>
    </div>  
  )
}