import React from 'react'
import { Sun, Moon } from 'lucide-react'

export default function Header({ theme, setTheme }) {
  return (
    <header
      className={`sticky top-0 z-50 backdrop-blur-md border-b transition-colors duration-500 ${
        theme === 'dark'
          ? 'bg-black/70 border-gray-800'
          : 'bg-blue-200 border-white/50 text-gray-800'
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#hero" className="font-semibold text-lg">
          My Portfolio
        </a>
        <nav className="flex items-center gap-4">
          <a href="#projects" className="text-sm">Projects</a>
          <a href="#about" className="text-sm">About</a>
          <a href="#contact" className="text-sm">Contact</a>
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label="Toggle theme"
            className="ml-2 p-2 rounded-full border flex items-center justify-center transition-colors duration-300"
          >
            {theme === 'dark' ? (
              <Sun size={18} className="text-yellow-400" />
            ) : (
              <Moon size={18} className="text-gray-700" />
            )}
          </button>
        </nav>
      </div>
    </header>
  )
}
