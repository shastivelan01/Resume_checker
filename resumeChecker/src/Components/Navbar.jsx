import React from 'react'

const Navbar = ({ NAV_LINKS }) => {
  return (
    
       <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer shrink-0">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-violet-500 rounded-lg flex items-center justify-center text-white text-sm">
              📄
            </div>
            <div>
              <p className="font-bold text-base text-slate-900 leading-none">resume.io</p>
              <p className="text-[9px] text-slate-400 leading-none">by career.io</p>
            </div>
          </div>

          {/* Nav links */}
          <div className="hidden md:flex items-center gap-6 flex-1 justify-center">
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                className="text-slate-800 text-sm font-medium flex items-center gap-1 hover:text-indigo-500 transition-colors whitespace-nowrap"
              >
                {link.label}
                {link.hasDropdown && (
                  <span className="text-[10px] opacity-50">▾</span>
                )}
              </button>
            ))}
          </div>

          {/* Auth */}
          <div className="flex items-center gap-4 shrink-0">
            <button className="text-indigo-500 font-semibold text-sm hover:text-indigo-700 transition-colors">
              Sign in
            </button>
            <button className="bg-gradient-to-r from-indigo-500 to-violet-500 text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:shadow-lg hover:shadow-indigo-200 hover:-translate-y-0.5 transition-all duration-150 whitespace-nowrap">
              Create my resume
            </button>
          </div>
        </div>
      </nav>
         
   
  )
}

export default Navbar