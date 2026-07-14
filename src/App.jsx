import React, { useState, useEffect } from 'react'
import TaskInput from './components/TaskInput'
import FilterTabs from './components/FilterTabs'
import TaskList from './components/TaskList'

// Initial baseline tasks for a warm, planner-inspired welcome state
const DEFAULT_TASKS = [
  { id: '1', text: 'Review today’s design sketches', completed: false, createdAt: Date.now() - 3600000 },
  { id: '2', text: 'Draft weekly studio update', completed: false, createdAt: Date.now() - 7200000 },
  { id: '3', text: 'Clean coffee maker and prep beans', completed: true, createdAt: Date.now() - 10800000 },
]

export default function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem('docket_tasks')
      return saved ? JSON.parse(saved) : DEFAULT_TASKS
    } catch (e) {
      console.error('Failed to parse docket_tasks from localStorage', e)
      return DEFAULT_TASKS
    }
  })

  const [filter, setFilter] = useState('All') // 'All' | 'Active' | 'Completed'
  const [isCompletedExpanded, setIsCompletedExpanded] = useState(true)

  // Persist tasks in localStorage on change
  useEffect(() => {
    localStorage.setItem('docket_tasks', JSON.stringify(tasks))
  }, [tasks])

  // Get formatted date in elegant serif style
  const getFormattedDate = () => {
    const today = new Date()
    const weekday = today.toLocaleDateString('en-US', { weekday: 'long' })
    const month = today.toLocaleDateString('en-US', { month: 'long' })
    const day = today.toLocaleDateString('en-US', { day: 'numeric' })
    return { weekday, dateString: `${month} ${day}` }
  }

  const { weekday, dateString } = getFormattedDate()

  // Task Actions
  const addTask = (text) => {
    const newTask = {
      id: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 9),
      text: text.trim(),
      completed: false,
      createdAt: Date.now(),
    }
    setTasks((prev) => [newTask, ...prev])
  }

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  // Smooth deletion: mark as deleting, wait 180ms for fadeOut to play, then filter out
  const deleteTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, isDeleting: true } : task
      )
    )
    setTimeout(() => {
      setTasks((prev) => prev.filter((task) => task.id !== id))
    }, 180)
  }

  // Active (incomplete) tasks count
  const activeCount = tasks.filter((t) => !t.completed).length

  return (
    <div className="min-h-screen bg-sky-bg text-navy-dark font-sans flex flex-col justify-between py-12 px-6 sm:px-8 selection:bg-sky-accent/10 selection:text-navy-dark">
      {/* Main Container */}
      <div className="max-w-[480px] w-full mx-auto flex-grow flex flex-col">
        {/* Header */}
        <header className="mb-10 select-none">
          <div className="flex items-baseline justify-between">
            <h1 className="font-serif text-3xl font-medium tracking-tight text-navy-dark">
              Docket
            </h1>
            <div className="text-right">
              <span className="block font-serif text-lg text-navy-dark/80 italic leading-none">
                {weekday}
              </span>
              <span className="block font-sans text-xs tracking-wider uppercase text-navy-dark/40 font-medium mt-1">
                {dateString}
              </span>
            </div>
          </div>
          <div className="h-[1px] bg-navy-dark/10 mt-5 w-full"></div>
        </header>

        {/* Input Form */}
        <section className="mb-8">
          <TaskInput onAddTask={addTask} />
        </section>

        {/* Filter Navigation */}
        <section className="mb-6">
          <FilterTabs
            currentFilter={filter}
            onFilterChange={setFilter}
            activeCount={activeCount}
          />
        </section>

        {/* Task List Section */}
        <main className="flex-grow">
          <TaskList
            tasks={tasks}
            filter={filter}
            onToggle={toggleTask}
            onDelete={deleteTask}
            isCompletedExpanded={isCompletedExpanded}
            onToggleCompletedExpanded={() => setIsCompletedExpanded(!isCompletedExpanded)}
          />
        </main>
      </div>

      {/* Quiet Footer */}
      <footer className="max-w-[480px] w-full mx-auto mt-12 text-center select-none">
        <p className="font-sans text-[10px] uppercase tracking-widest text-navy-dark/30">
          Docket — A Daily Tool
        </p>
      </footer>
    </div>
  )
}
