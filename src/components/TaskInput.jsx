import React, { useState } from 'react'

export default function TaskInput({ onAddTask }) {
  const [text, setText] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    onAddTask(text)
    setText('')
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-3 w-full group relative">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a task..."
        className="flex-grow bg-transparent border-b border-navy-dark/15 focus:border-sky-accent py-2 px-1 text-sm text-navy-dark placeholder-navy-dark/30 focus:outline-none transition-colors duration-200"
      />
      <button
        type="submit"
        disabled={!text.trim()}
        className={`text-xs uppercase tracking-widest font-medium py-2 px-1 transition-all duration-200 select-none ${
          text.trim()
            ? 'text-sky-accent cursor-pointer opacity-100 hover:tracking-widest'
            : 'text-navy-dark/20 cursor-not-allowed opacity-60'
        }`}
      >
        Add
      </button>
    </form>
  )
}
