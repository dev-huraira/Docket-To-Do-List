import React from 'react'
import TaskItem from './TaskItem'
import { ChevronDown } from 'lucide-react'

export default function TaskList({
  tasks,
  filter,
  onToggle,
  onDelete,
  isCompletedExpanded,
  onToggleCompletedExpanded,
}) {
  const activeTasks = tasks.filter((t) => !t.completed)
  const completedTasks = tasks.filter((t) => t.completed)

  // Determine what to display based on the selected filter
  let displayedTasks = []
  if (filter === 'Active') {
    displayedTasks = activeTasks
  } else if (filter === 'Completed') {
    displayedTasks = completedTasks
  } else {
    displayedTasks = activeTasks // Under 'All', active tasks go in the main list
  }

  const isListEmpty = tasks.length === 0
  const isFilterEmpty =
    (filter === 'Active' && activeTasks.length === 0) ||
    (filter === 'Completed' && completedTasks.length === 0)

  if (isListEmpty) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center select-none animate-slide-in">
        <p className="font-sans text-sm text-navy-dark/30 italic">
          Nothing on your list yet — add your first task above
        </p>
      </div>
    )
  }

  if (isFilterEmpty) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center select-none animate-slide-in">
        <p className="font-sans text-sm text-navy-dark/30 italic">
          {filter === 'Active' ? 'No active tasks left.' : 'No completed tasks yet.'}
        </p>
      </div>
    )
  }

  return (
    <div className="flex flex-col w-full">
      {/* Main List (Active tasks, or completed-only if selected filter is Completed) */}
      <div className="flex flex-col">
        {displayedTasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))}
      </div>

      {/* Collapsible Completed Section under 'All' filter */}
      {filter === 'All' && completedTasks.length > 0 && (
        <div className="mt-6">
          {/* Header Toggle */}
          <button
            type="button"
            onClick={onToggleCompletedExpanded}
            className="flex items-center gap-1.5 py-2 text-xs font-medium uppercase tracking-widest text-navy-dark/40 hover:text-navy-dark/60 transition-colors focus:outline-none select-none cursor-pointer"
          >
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                isCompletedExpanded ? 'rotate-0' : '-rotate-90'
              }`}
            />
            <span>Completed ({completedTasks.length})</span>
          </button>

          {/* Collapsible List Container */}
          <div
            className={`transition-all duration-300 overflow-hidden ${
              isCompletedExpanded
                ? 'max-h-[1000px] opacity-100 mt-2'
                : 'max-h-0 opacity-0 pointer-events-none'
            }`}
          >
            <div className="flex flex-col border-t border-navy-dark/[0.04]">
              {completedTasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggle={onToggle}
                  onDelete={onDelete}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
