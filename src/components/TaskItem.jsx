import React from 'react'
import { X } from 'lucide-react'

export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div
      className={`flex items-center justify-between py-3 px-1 border-b border-navy-dark/[0.06] group text-sm min-h-[48px] select-none transition-all duration-200 ${
        task.isDeleting ? 'animate-fade-out' : 'animate-slide-in'
      }`}
    >
      {/* Checkbox Margin (Left) */}
      <div className="flex-shrink-0 flex items-center justify-center w-6">
        <button
          type="button"
          onClick={() => onToggle(task.id)}
          className={`checkbox-custom ${task.completed ? 'checked' : ''}`}
          aria-label={task.completed ? "Mark task incomplete" : "Mark task complete"}
        >
          {task.completed && (
            <svg
              className="w-3 h-3 text-sky-check stroke-[3]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          )}
        </button>
      </div>

      {/* Task Text (Center) */}
      <div className="flex-grow text-center px-4 overflow-hidden">
        <span
          className={`task-text text-sm font-sans tracking-wide text-navy-dark/90 leading-relaxed break-words block ${
            task.completed ? 'task-text-completed' : ''
          }`}
        >
          {task.text}
        </span>
      </div>

      {/* Quiet Delete Action (Right) */}
      <div className="flex-shrink-0 flex items-center justify-center w-6">
        <button
          type="button"
          onClick={() => onDelete(task.id)}
          className="text-navy-dark/30 hover:text-navy-dark/80 transition-opacity transition-colors duration-150 opacity-0 group-hover:opacity-100 focus-within:opacity-100 p-1"
          aria-label="Delete task"
        >
          <X className="w-3.5 h-3.5 stroke-[2]" />
        </button>
      </div>
    </div>
  )
}
