"use client"
import React, { useState, useEffect } from 'react'

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  return (
    <nav className="bg-white dark:bg-gray-900 text-gray-800 dark:text-white shadow-md px-6 py-4 flex justify-between items-center">
      {/* Logo */}
      <div className="text-2xl font-bold">Samrdhi Finance</div>

      {/* Navigation Links */}
      <ul className="flex space-x-6">
        <li className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer">Home</li>
        <li className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer">Services</li>
        <li className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer">Contact</li>
      </ul>

      {/* Theme Toggle Button */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="bg-gray-200 dark:bg-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition"
      >
        {darkMode ? '🌙 Dark' : '☀️ Light'}
      </button>
    </nav>
  )
}

export default Navbar
