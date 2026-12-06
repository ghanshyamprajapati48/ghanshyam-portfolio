import { Code2, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { portfolioData } from "../../data/portfolioData";

export default function Footer({ onSocialClick }) {
  const year = new Date().getFullYear();

  return (
    <footer className="no-print relative z-10 border-t border-slate-800/80 bg-[#050608]/90">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="font-display text-lg font-bold text-white">
              {portfolioData.profile.name}
            </span>
            <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
              {portfolioData.profile.availability}
            </span>
          </div>
          <p className="mt-1.5 flex items-center gap-1.5 text-sm text-slate-400">
            <MapPin className="h-3.5 w-3.5 text-sky-400" />
            {portfolioData.profile.location} · MERN Stack Developer, Software Engineer & Data Analyst
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${portfolioData.profile.email}`}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0c1018] px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-sky-400/40 hover:text-white"
          >
            <Mail className="h-3.5 w-3.5 text-sky-400" />
            Email
          </a>
          <button
            type="button"
            onClick={() => onSocialClick("github", "GitHub")}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0c1018] px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-sky-400/40 hover:text-white"
          >
            <Github className="h-3.5 w-3.5 text-slate-300" />
            GitHub
          </button>
          <button
            type="button"
            onClick={() => onSocialClick("linkedin", "LinkedIn")}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0c1018] px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-sky-400/40 hover:text-white"
          >
            <Linkedin className="h-3.5 w-3.5 text-sky-400" />
            LinkedIn
          </button>
          <button
            type="button"
            onClick={() => onSocialClick("leetcode", "LeetCode")}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0c1018] px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-amber-400/40 hover:text-white"
          >
            <Code2 className="h-3.5 w-3.5 text-amber-400" />
            LeetCode
          </button>
          <Link
            to="/resume"
            className="inline-flex items-center rounded-xl border border-slate-800 bg-[#0c1018] px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-indigo-400/40 hover:text-white"
          >
            Printable Resume
          </Link>
        </div>
      </div>

      <div className="border-t border-slate-900 px-4 py-4 text-center text-xs text-slate-500">
        © {year} {portfolioData.profile.name}. Built with React, Tailwind CSS, Framer Motion & Lucide Icons.
      </div>
    </footer>
  );
}
