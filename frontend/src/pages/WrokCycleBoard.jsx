import React from "react";
import Header from "../components/WorkCycleBoard/Header";
import TaskColumn from "../components/WorkCycleBoard/TaskColumn";
import FooterBar from "../components/WorkCycleBoard/FooterBar";
import Sidebar from "../components/Sidebar";

function WorkCycleBoard() {
  const tasks = {
    todo: [
      { title: "Design app interface", desc: "Create wireframes for main features", user: "Sarah", priority: "Medium" },
      { title: "Research competitors", desc: "Analyze 3 competitors", user: "John", priority: "Low" },
      { title: "Write documentation", desc: "Create user guide", user: "Emily", priority: "High" },
    ],
    inProgress: [
      { title: "Develop login feature", desc: "Implement authentication", user: "Sarah", priority: "High" },
      { title: "Build dashboard UI", desc: "Create layout and components", user: "John", priority: "Medium" },
    ],
    done: [
      { title: "Create logo", desc: "Design and brand identity", user: "Emily", priority: "Low" },
      { title: "Design onboarding flow", desc: "Wireframes and user journey", user: "Sarah", priority: "Medium" },
    ],
  };

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Sidebar - fixed width */}
      <div className="w-64 flex-shrink-0">
        <Sidebar />
      </div>

      {/* Main content fills the rest */}
      <div className="flex-1 p-6 flex flex-col">
        <Header />

        <div className="flex flex-1 gap-6 mt-6 overflow-x-auto">
          <TaskColumn title="To Do" color="red" tasks={tasks.todo} />
          <TaskColumn title="In Progress" color="yellow" tasks={tasks.inProgress} />
          <TaskColumn title="Done" color="green" tasks={tasks.done} />
        </div>

        <FooterBar total={12} completed={5} />
      </div>
    </div>
  );
}

export default WorkCycleBoard;
