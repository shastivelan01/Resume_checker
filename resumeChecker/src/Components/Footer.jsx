
const Footer = ({FOOTER_LINKS}) => {
  return (
     <footer className="bg-slate-900 px-6 pt-16 pb-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-10 mb-14">
            {/* Brand col */}
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-violet-500 rounded-lg flex items-center justify-center text-white text-sm">
                  📄
                </div>
                <div>
                  <p className="font-bold text-white text-base leading-none">resume.io</p>
                  <p className="text-[9px] text-slate-500 leading-none">by career.io</p>
                </div>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed max-w-xs mb-5">
                The world's most intuitive resume builder. Create a professional
                resume in minutes.
              </p>
              <div className="flex gap-2">
                {["𝕏", "in", "f"].map((s) => (
                  <button
                    key={s}
                    className="w-9 h-9 rounded-lg bg-slate-800 text-slate-400 text-sm font-bold hover:bg-slate-700 hover:text-white transition-colors flex items-center justify-center"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Link columns */}
            {Object.entries(FOOTER_LINKS).map(([section, links]) => (
              <div key={section}>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
                  {section}
                </p>
                <ul className="space-y-2.5">
                  {links.map((link) => (
                    <li key={link}>
                      <button className="text-sm text-slate-500 hover:text-white transition-colors text-left">
                        {link}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div className="border-t border-slate-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-slate-600">
              © 2026 resume.io by career.io. All rights reserved.
            </p>
            <div className="flex gap-6">
              {["Privacy Policy", "Terms of Service", "Cookie Settings"].map((l) => (
                <button
                  key={l}
                  className="text-xs text-slate-600 hover:text-slate-400 transition-colors"
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>
  )
}

export default Footer