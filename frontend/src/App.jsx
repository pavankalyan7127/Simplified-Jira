import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Projects from './pages/Projects'
import Reports from './pages/Reports'
import Settings from './pages/Settings'
import WorkCycleBoard from './pages/WrokCycleBoard'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import HomePage from './pages/HomePage'
import Step1 from './pages/CreateProject/Step1'
import Step2 from './pages/CreateProject/Step2'
import Step3 from './pages/CreateProject/Step3'
import ProjectToDoList from './pages/ProjectToDoList'

export default function App(){
  return (
    // <div className="min-h-screen flex">
      /* <Sidebar /> */
      // <div className="flex-1 flex flex-col">
        /* <Navbar /> */
        <div className=''>
          <Routes>
            <Route path="/" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/homepage" element={<HomePage />} />
            <Route path="/step1" element={<Step1 />} />
            <Route path="/step2" element={<Step2 />} />
            <Route path="/step3" element={<Step3 />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/WorkCycleBoard" element={<WorkCycleBoard />} />
            <Route path="/projecttodolist" element={<ProjectToDoList />} />
          </Routes>
        </div>
      // </div>
    // </div>
  )
}