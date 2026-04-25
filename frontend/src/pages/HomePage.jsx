import React from "react";
import ProjectCard from "../components/HomePage/ProjectCard";
import { NavLink } from "react-router-dom";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-[#f8f9fb] px-8 py-6">
      {/* Header */}
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-xl font-semibold text-gray-800">
          Welcome back, Sarah
        </h1>
        <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold">
          S
        </div>
      </header>

      <p className="text-sm text-gray-500 mb-10">
        Start managing your projects with Simplified Jira
      </p>

      {/* Create New Project */}
      <section className="mb-10">
        <h2 className="font-semibold text-gray-700 mb-2">Create New Project</h2>
        <p className="text-sm text-gray-500 mb-3">
          Start a new project in just a few clicks
        </p>
        <NavLink to={"/step1"}>
            <button className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-5 py-2 rounded-md font-medium hover:shadow-md hover:scale-[1.02] transition-transform">
            + Create New Project
            </button>
        </NavLink>
      </section>

      {/* Invitations & Roles */}
      <section className="mb-10">
        <h2 className="font-semibold text-gray-700 mb-2">
          Invitations & Roles
        </h2>
        <p className="text-sm text-gray-500 mb-3">
          Pending role assignments from other users
        </p>
        <div className="bg-white rounded-2xl p-6 text-center text-gray-500 card-shadow">
          You have no pending role invitations.
          <br />
          <span className="text-xs text-gray-400">
            Check back later or invite others to your projects!
          </span>
        </div>
      </section>

      {/* My Projects */}
      <section>
        <h2 className="font-semibold text-gray-700 mb-1">My Projects</h2>
        <p className="text-sm text-gray-500 mb-4">
          Projects you lead or contribute to
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <ProjectCard
            title="Team Project Alpha"
            description="Project for Q4 development cycle"
            members="3"
            tasks="12"
          />
          <ProjectCard
            title="Design System v2"
            description="Complete redesign of UI components"
            members="5"
            tasks="28"
          />
          <ProjectCard
            title="Mobile App Redesign"
            description="Modernizing the mobile experience"
            members="4"
            tasks="19"
          />
          <ProjectCard
            title="API Integration"
            description="Third-party service integration"
            members="2"
            tasks="8"
          />
          <ProjectCard
            title="Performance Optimization"
            description="Improving application speed and efficiency"
            members="3"
            tasks="15"
          />
        </div>
      </section>
    </div>
  );
};

export default HomePage;
