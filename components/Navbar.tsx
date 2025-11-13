import Link from 'next/link'
import React from 'react'

export default function Navbar({ theme, toggleTheme } : { theme: string, toggleTheme: ()=>void }) {
  return (
    <nav className="w-full py-4 px-6 flex items-center justify-between glass">
      <div className="flex items-center gap-4">
        <button className="p-2 rounded-md text-xl font-bold tracking-tight text-primary">CinePlus</button>
        <Link href="/" className="px-3 py-2 rounded-md">Home</Link>
        {/* <div className="hidden md:block">
          <input placeholder="Search movies..." className="px-3 py-2 rounded-md bg-transparent border border-gray-700 focus:outline-none focus:ring-2 focus:ring-primary" />
        </div> */}
      </div>
      <div className="flex items-center gap-3">
        <button onClick={toggleTheme} className="px-3 py-2 rounded-md glass">
          {theme === 'dark' ? 'Light' : 'Dark'}
        </button>
        
      </div>
    </nav>
  )
}
