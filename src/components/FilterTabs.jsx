import React from 'react'

export default function FilterTabs({ currentFilter, onFilterChange, activeCount }) {
  const tabs = ['All', 'Active', 'Completed']

  return (
    <div className="flex items-center justify-between border-b border-navy-dark/5 pb-2 select-none">
      {/* Tabs */}
      <div className="flex gap-4">
        {tabs.map((tab) => {
          const isActive = currentFilter === tab
          return (
            <button
              key={tab}
              onClick={() => onFilterChange(tab)}
              className={`text-xs font-medium tracking-wider transition-colors duration-150 relative pb-2 -mb-2 ${
                isActive ? 'text-navy-dark' : 'text-navy-dark/40 hover:text-navy-dark/70'
              }`}
            >
              {tab}
              {isActive && (
                <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-sky-accent/80 animate-fade-in" />
              )}
            </button>
          )
        })}
      </div>

      {/* Task Count */}
      <span className="text-xs text-navy-dark/40 tracking-wide">
        {activeCount} {activeCount === 1 ? 'task' : 'tasks'} left
      </span>
    </div>
  )
}
