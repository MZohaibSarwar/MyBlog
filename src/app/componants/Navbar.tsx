import Link from 'next/link'
import React from 'react'

function Navbar() {
  return (
    <nav className="fixed mx-auto top-0 left-0 right-0 z-10 bg-gray-900 py-4 sm:py-6 border border-[#33353f] bg-opecity-100">
      <div className="container mx-auto flex justify-between items-center sm:px-20 px-6">
        <Link href="/" className="text-white text-2xl font-bold">
          MyBlog
        </Link>
        <div>
          <Link href="/posts/4" className="text-gray-300 hover:text-white mx-2">
            About
          </Link>
          <Link href="#projects" className="text-gray-300 hover:text-white mx-2">
            Projects
          </Link>
          <Link href="#blog" className="text-gray-300 hover:text-white mx-2">
            Blog
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
