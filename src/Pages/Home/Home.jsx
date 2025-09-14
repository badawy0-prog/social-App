import React from "react";
import { counterContext } from "../../context/counter/Counter";
import { useContext } from "react";

export default function Home() {
  

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 via-blue-700 to-blue-900 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 transition-colors duration-300">
      <title>home</title>
      <div className="text-center p-10 rounded-3xl shadow-2xl bg-white/70 dark:bg-gray-900/70 backdrop-blur-lg border border-gray-200 dark:border-gray-700">
        <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-blue-500 to-blue-400 mb-6">Welcome to Social!</h1>
        <p className="text-lg md:text-2xl text-gray-700 dark:text-gray-200 mb-8">Connect, share, and discover amazing posts from the community.</p>
        <a href="/posts" className="inline-block px-8 py-4 rounded-full bg-gradient-to-r from-blue-700 to-blue-500 text-white font-bold shadow-lg hover:scale-105 transition-transform duration-200">Explore Posts</a>
      </div>
    </div>
  );
}
