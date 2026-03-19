
const Stats = ({STATS}) => {
  return (
    <section className="bg-white py-12 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-5">
          {STATS.map((s) => (
            <div key={s.label} className="bg-slate-50 rounded-2xl p-6 text-center shadow-sm">
              <p className="text-3xl font-extrabold text-indigo-500 mb-1">{s.value}</p>
              <p className="text-sm text-slate-500">{s.label}</p>
            </div>
          ))}
        </div>
      </section>
  )
}

export default Stats