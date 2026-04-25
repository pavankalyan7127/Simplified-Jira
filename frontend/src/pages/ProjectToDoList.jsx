import React from 'react'
import Sidebar from '../components/Sidebar';
import TaskCard from '../components/ProjectToDoList/TaskCard';


const ProjectToDoList = () => {
    const tasks = [
    {
      title: "Design app interface",
      desc: "Create wireframes for dashboard, user profile, and task board",
      tags: ["UI", "Design"],
      priority: "High",
      avatar: "S",
    },
    {
      title: "Implement authentication system",
      desc: "Set up JWT tokens, login/signup flows, and password reset functionality",
      tags: ["Backend", "Security"],
      priority: "High",
      avatar: "M",
    },
    {
      title: "Set up database schema",
      desc: "Design PostgreSQL tables for users, projects, tasks, and workflow cycles",
      tags: ["Database", "Infrastructure"],
      priority: "Medium",
      avatar: "J",
    },
    {
      title: "Create API endpoints",
      desc: "Build RESTful endpoints for tasks, projects, and user management",
      tags: ["API", "Backend"],
      priority: "Medium",
      avatar: "A",
    },
    {
      title: "Write unit tests",
      desc: "Create comprehensive test coverage for core functions and API endpoints",
      tags: ["Testing", "QA"],
      priority: "Low",
      avatar: "T",
    },
    {
      title: "Setup CI/CD pipeline",
      desc: "Configure GitHub Actions for automated testing and deployment",
      tags: ["DevOps", "Infrastructure"],
      priority: "Medium",
      avatar: "D",
    },
    {
      title: "Implement real-time notifications",
      desc: "Add WebSocket support for live task updates and team collaboration",
      tags: ["Frontend", "Backend"],
      priority: "High",
      avatar: "K",
    },
  ];

  return (
<div className="min-h-screen flex bg-gray-50">
  {/* Sidebar - fixed width */}
  <div className="w-64 flex-shrink-0">
    <Sidebar />
  </div>

  {/* Main content area - takes full remaining width */}
  <div className="flex-1 flex flex-col bg-gray-50 text-gray-800 font-sans overflow-y-auto">
    <div className="flex flex-col w-full h-full px-10 py-6 space-y-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-2xl font-semibold">Project To-Do List</h2>
          <p className="text-sm text-gray-500">
            All your project’s pending tasks in one place
          </p>
        </div>
        <div className="flex space-x-2">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">
            + Add New Task
          </button>
          <button className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg text-sm hover:bg-blue-50">
            Start Work Cycle
          </button>
        </div>
      </div>

      <div className="w-full">
        <input
          type="text"
          placeholder="Search tasks..."
          className="w-full rounded-lg border border-gray-200 bg-white py-2 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <div className="flex flex-row gap-6">
        {/* Left Section */}
        <div className="flex-1 overflow-y-auto">
          <p className="text-sm text-gray-500 mb-3">{tasks.length} tasks</p>
          {tasks.map((task, idx) => (
            <TaskCard key={idx} {...task} />
          ))}
        </div>

        {/* Right Sidebar */}
        <div className="w-80 flex flex-col space-y-6">
          <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Task Summary</h3>
            <p className="text-xs text-gray-400 mb-4">What's in your backlog</p>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Total Tasks</span>
                <span className="font-semibold text-gray-700">40</span>
              </div>

              <div>
                <p className="text-gray-500 text-sm mb-1">Tasks by Priority</p>
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-red-500">● High</span>
                    <span>12 tasks</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-yellow-500">● Medium</span>
                    <span>18 tasks</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">● Low</span>
                    <span>10 tasks</span>
                  </div>
                </div>
              </div>

              <div className="border-t pt-3 mt-3">
                <p className="text-xs text-gray-500">Selected for Next Cycle</p>
                <p className="text-green-600 font-semibold text-lg">5 tasks</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Filter Tasks</h3>
            <div className="flex flex-col space-y-2">
              <button className="text-sm font-medium text-blue-600 border border-blue-500 rounded-lg px-3 py-1.5 bg-blue-50">
                All
              </button>
              <button className="text-sm text-gray-600 bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 hover:bg-gray-100">
                High Priority
              </button>
              <button className="text-sm text-gray-600 bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 hover:bg-gray-100">
                Medium Priority
              </button>
              <button className="text-sm text-gray-600 bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 hover:bg-gray-100">
                Low Priority
              </button>
              <button className="text-sm text-gray-600 bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 hover:bg-gray-100">
                Unassigned
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

  )
}

export default ProjectToDoList
