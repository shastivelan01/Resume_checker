import { useRef } from "react";

const Hero = ({ dragging, setDragging }) => {
  const fileInputRef = useRef(null);

  const handleFileUpload = async (file) => {
    // Validate file type
    const allowedTypes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];
    if (!allowedTypes.includes(file.type)) {
      alert("Only PDF and DOCX files are allowed.");
      return;
    }

    // Validate file size (max 2MB)
    const maxSize = 2 * 1024 * 1024;
    if (file.size > maxSize) {
      alert("File size must be under 2MB.");
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);

    try {
      const response = await fetch("https://your-api.com/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Upload failed");

      const data = await response.json();
      console.log("Upload successful:", data);
    } catch (error) {
      console.error("Error uploading file:", error);
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-100 via-indigo-50 to-violet-50 py-20 px-6">
      {/* Background glow blob */}
      <div className="absolute -top-24 -right-24 w-[500px] h-[500px] rounded-full bg-violet-400/10 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
        {/* Left content */}
        <div className="flex-1 max-w-xl">
          <span className="fade-up inline-block bg-gradient-to-r from-indigo-500 to-violet-500 text-white text-xs font-semibold px-4 py-1.5 rounded-full mb-5">
            ✨ AI-Powered
          </span>

          <h1 className="fade-up-2 text-5xl font-extrabold leading-tight text-slate-900 mb-5">
            Free AI <span className="text-indigo-500">ATS</span>
            <br />Resume Checker
          </h1>

          <p className="fade-up-3 text-lg text-slate-500 leading-relaxed mb-9">
            Is your resume good enough? Run 16 essential checks on your resume.
            It's fast, and free. High scores lead to more interviews.
          </p>

          {/* Upload zone */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              const file = e.dataTransfer.files[0];
              if (file) handleFileUpload(file);
            }}
            className={`fade-up-3 border-2 border-dashed rounded-2xl p-10 text-center transition-all duration-200
              ${
                dragging
                  ? "border-indigo-500 bg-indigo-50"
                  : "border-indigo-200 bg-white hover:border-indigo-400 hover:bg-indigo-50/50"
              }`}
          >
            <div className="text-4xl mb-3">📎</div>
            <p className="text-slate-400 text-sm mb-1">
              Drop your resume here or choose a file
            </p>
            <p className="text-slate-300 text-xs mb-6">
              PDF & DOCX only (max 2MB)
            </p>

            {/* Hidden file input */}
            <input
              type="file"
              accept=".pdf,.docx"
              ref={fileInputRef}
              className="hidden"
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) handleFileUpload(file);
              }}
            />

            {/* Button triggers hidden input */}
            <button
              className="bg-gradient-to-r from-indigo-500 to-violet-500 text-white font-semibold px-8 py-3 rounded-xl hover:shadow-lg hover:shadow-indigo-200 hover:-translate-y-0.5 transition-all duration-150 text-sm"
              onClick={() => fileInputRef.current.click()}
            >
              Upload my resume ↑
            </button>
          </div>
        </div>

        {/* Right — floating resume cards */}
        <div className="flex-1 relative h-96 hidden md:block">
          {/* Card 1 — back left */}
          <div className="card1 absolute left-2 top-2 w-44 bg-white rounded-xl shadow-xl p-4">
            <div className="h-2.5 w-2/3 bg-indigo-500 rounded mb-2" />
            <div className="h-1.5 w-full bg-slate-100 rounded mb-4" />
            <p className="text-[10px] font-bold text-indigo-500 mb-0.5">Taylor Greene</p>
            <p className="text-[8px] text-slate-400 mb-3">Chief Technology Officer</p>
            {["w-4/5", "w-3/5", "w-11/12", "w-2/3", "w-1/2"].map((w, i) => (
              <div key={i} className={`h-1.5 bg-slate-100 rounded mb-1.5 ${w}`} />
            ))}
          </div>

          {/* Card 2 — back right */}
          <div className="card2 absolute right-2 top-16 w-52 bg-white rounded-xl shadow-xl p-4">
            <div className="h-2.5 w-1/2 bg-emerald-400 rounded mb-2" />
            <p className="text-[10px] font-bold text-slate-800 mb-0.5">Ada Smith</p>
            <p className="text-[8px] text-slate-400 mb-3">Google Project Manager</p>
            <p className="text-[8px] font-semibold text-slate-600 mb-2">Career Experience</p>
            {["w-11/12", "w-3/4", "w-5/6", "w-2/3"].map((w, i) => (
              <div key={i} className={`h-1.5 bg-emerald-100 rounded mb-1.5 ${w}`} />
            ))}
          </div>

          {/* Card 3 — front center */}
          <div className="card3 absolute left-16 top-14 w-56 bg-white rounded-xl shadow-2xl z-10">
            <div className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-2.5 rounded-t-xl">
              Kane Jones
            </div>
            <div className="p-4">
              <p className="text-[8px] text-slate-400 mb-3">
                29 Lorem Street, Austin, TX | (123) 456-7890
              </p>
              <p className="text-[8px] font-bold text-slate-700 mb-2">Career Experience</p>
              {["w-full", "w-4/5", "w-3/4", "w-11/12", "w-3/5"].map((w, i) => (
                <div key={i} className={`h-1.5 bg-slate-100 rounded mb-1.5 ${w}`} />
              ))}
              <p className="text-[8px] font-bold text-slate-700 mt-3 mb-2">Education</p>
              <div className="h-1.5 bg-slate-100 rounded mb-1.5 w-5/6" />
              <div className="h-1.5 bg-slate-100 rounded w-2/3" />
            </div>
          </div>

          {/* Sparkles */}
          <span className="absolute top-2 right-24 text-indigo-400 text-xl opacity-70">✦</span>
          <span className="absolute bottom-20 left-2 text-violet-400 text-base opacity-60">✦</span>
          <span className="absolute bottom-4 right-10 text-indigo-500 text-2xl opacity-70">✦</span>

          {/* Checkmark badge */}
          <div className="absolute bottom-12 right-6 w-11 h-11 bg-gradient-to-br from-indigo-500 to-violet-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-300 z-20 text-white text-xl font-bold">
            ✓
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;