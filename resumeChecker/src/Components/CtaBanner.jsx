import React from 'react'

const CtaBanner = () => {
  return (
     <section className="bg-gradient-to-r from-indigo-500 to-violet-500 py-20 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-extrabold text-white mb-4">
            Ready to boost your job search?
          </h2>
          <p className="text-indigo-100 text-lg mb-10 leading-relaxed">
            Upload your resume now and get your free ATS score in seconds.
          </p>
          <button className="bg-white text-indigo-600 font-bold px-10 py-4 rounded-xl text-base shadow-lg hover:-translate-y-0.5 hover:shadow-xl transition-all duration-150">
            Check my resume — it's free ↑
          </button>
        </div>
      </section>
  )
}

export default CtaBanner