import React from 'react'

export default function About() {
  return (<>
    <title>about</title>
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 via-blue-700 to-blue-900 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 transition-colors duration-300">
      <div className="max-w-xl w-full p-10 rounded-3xl shadow-2xl bg-white/70 dark:bg-gray-900/70 backdrop-blur-lg border border-gray-200 dark:border-gray-700 text-center">
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-blue-500 to-blue-400 mb-4">About Social</h1>
        <p className="text-lg text-gray-700 dark:text-gray-200">This is a modern social platform built with React, Hero UI, and Tailwind CSS. Share your thoughts, connect with friends, and enjoy a beautiful, fast experience.</p>
      </div>
    </div>
  </>)
}
