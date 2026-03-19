import { useState } from "react";
import './index.css';
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Features from "./Components/Features";
import Stats from "./Components/Stats";
import CtaBanner from "./Components/CtaBanner";
import Footer from "./Components/Footer";
const NAV_LINKS = [
  { label: "Resume Templates", hasDropdown: true },
  { label: "Resume Examples", hasDropdown: true },
  { label: "Cover Letter", hasDropdown: true },
  { label: "FAQ" },
  { label: "Resources", hasDropdown: true },
];

const FEATURES = [
  {
    icon: "📋",
    title: "ATS Compatibility Check",
    desc: "See if your resume passes through Applicant Tracking Systems used by most employers.",
  },
  {
    icon: "📝",
    title: "Formatting & Structure",
    desc: "Ensure your layout, font sizes, and section order meet recruiter standards.",
  },
  {
    icon: "🔍",
    title: "Keyword Optimization",
    desc: "Identify missing keywords that match top job descriptions in your field.",
  },
  {
    icon: "✅",
    title: "16-Point Quality Score",
    desc: "Get an instant score with actionable recommendations to boost your chances.",
  },
];

const STATS = [
  { value: "4.8M+", label: "Resumes checked" },
  { value: "16", label: "Essential checks" },
  { value: "94%", label: "User satisfaction" },
  { value: "Free", label: "Always & forever" },
];

const FOOTER_LINKS = {
  Product: ["Resume Builder", "Cover Letter Builder", "Resume Checker", "Resume Score"],
  Templates: ["Simple Templates", "Modern Templates", "Creative Templates", "Professional Templates"],
  Resources: ["Resume Tips", "Career Blog", "Interview Guide", "Salary Guide"],
  Company: ["About Us", "Careers", "Press", "Contact"],
};

export default function ResumeIO() {
  const [dragging, setDragging] = useState(false);

  return (
    <div className="font-sans bg-slate-100 min-h-screen">
  
      {/* ── NAVBAR ── */}
      <Navbar NAV_LINKS={NAV_LINKS} />
      
      {/* ── HERO ── */}
      <Hero  NAV_LINKS={NAV_LINKS} setDragging={setDragging} dragging = {dragging} />
     
      {/* ── STATS ── */}
      <Stats  STATS = {STATS} />
      
      {/* ── FEATURES ── */}
      <Features FEATURES={FEATURES} />

      {/* ── CTA BANNER ── */}
     <CtaBanner />

      {/* ── FOOTER ── */}
     <Footer FOOTER_LINKS = {FOOTER_LINKS}/>
    </div>
  );
}