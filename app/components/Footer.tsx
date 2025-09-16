import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-gray-100 dark:bg-gray-900 text-gray-600 dark:text-gray-300 py-6 px-4 text-center">
      <div className="max-w-4xl mx-auto">
        <p className="text-sm">
          © {new Date().getFullYear()} Samrdhi Micro Finance. All rights reserved.
        </p>
        <div className="mt-2 flex justify-center space-x-4 text-sm">
          <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400">Privacy Policy</a>
          <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400">Terms of Service</a>
          <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400">Contact</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
