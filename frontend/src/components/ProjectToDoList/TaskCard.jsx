import React from 'react'

const TaskCard = ({ title, desc, tags, priority, avatar }) => {
    const priorityColors = {
    High: "text-red-500",
    Medium: "text-yellow-500",
    Low: "text-gray-500",
  };
  return (
   <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-3 flex justify-between items-start hover:shadow-md transition">
      <div className="flex items-start space-x-3">
        <input type="checkbox" className="mt-1 accent-blue-500" />
        <div>
          <h3 className="font-medium text-gray-800">{title}</h3>
          <p className="text-sm text-gray-500 mb-2">{desc}</p>
          <div className="flex space-x-2">
            {tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-2 py-0.5 bg-blue-50 text-blue-600 text-xs rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col items-end space-y-2">
        <span className={`text-xs font-semibold ${priorityColors[priority]}`}>
          ● {priority}
        </span>
        <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-xs font-semibold text-gray-600">
          {avatar}
        </div>
      </div>
    </div>
  )
}

export default TaskCard
