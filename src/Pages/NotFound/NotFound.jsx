import React from 'react'
import notFound from './../../assets/images/website-page-found-error-robot-character-broken-chatbot-mascot-disabled-site-technical-work_502272-1888.jpg'
import { Link, useNavigate } from 'react-router-dom'

export default function NotFound() {

  const navigate =useNavigate()
  return (
   <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-500 via-blue-700 to-blue-900 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 transition-colors duration-300">
    <div className="text-center p-10 rounded-3xl shadow-2xl bg-white/70 dark:bg-gray-900/70 backdrop-blur-lg border border-gray-200 dark:border-gray-700">
        <p className="text-8xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-blue-500 to-blue-400 mb-6 animate-pulse">404</p>
        <p className="text-4xl font-bold text-gray-700 dark:text-gray-200 mb-4">Page Not Found</p>
        <p className="text-lg text-gray-500 dark:text-gray-300 mb-8">Sorry, the page you are looking for could not be found.</p>
        <a href='/posts' className="inline-flex items-center space-x-2 bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-full shadow-lg transition duration-150 font-bold">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L7.414 9H15a1 1 0 110 2H7.414l2.293 2.293a1 1 0 010 1.414z" clipRule="evenodd"></path>
            </svg>
            <span>Return Home</span>
        </a>
    </div>
  </div>
  )
}
