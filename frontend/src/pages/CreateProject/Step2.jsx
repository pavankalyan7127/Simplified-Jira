import React from "react";
import ProgressBar from "../../components/CreateProject/ProgressBar";
import { NavLink } from "react-router-dom";

const Step2 = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10">
      {/* Header */}
      <div className="w-full max-w-4xl bg-white rounded-lg p-6 shadow-sm text-center">
        <h2 className="text-2xl font-semibold text-gray-800">Create New Project</h2>
        <p className="text-sm text-gray-500 mt-1">Step 2 of 3: Project Details</p>
        <ProgressBar step={2} />
      </div>

      {/* Content */}
      <div className="w-full max-w-4xl bg-white mt-6 rounded-xl shadow p-8">
        <h3 className="text-lg font-medium text-gray-800 mb-6">Tell us about your project</h3>

        <div className="space-y-6">
          {/* Project Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Project Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g., Campus Connect App"
              className="w-full border rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              rows={3}
              placeholder="Describe what your project is about..."
              className="w-full border rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            ></textarea>
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category (optional)
            </label>
            <div className="flex flex-wrap gap-2">
              {["Web App", "Mobile App", "Research", "College Project", "Other"].map((item) => (
                <button
                  key={item}
                  className="px-3 py-1 text-sm border rounded-full hover:bg-blue-100 text-blue-600"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Start Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Start Date (optional)
            </label>
            <input
              type="date"
              className="w-full border rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex justify-center gap-4 mt-8">
        <NavLink to={"/step1"}>
          <button className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300">
            Back
          </button>
        </NavLink>
        
        <NavLink to={"/step3"}>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Next
          </button>
        </NavLink>
      </div>
    </div>
  );
};

export default Step2;
