import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Code2,
  Cpu,
  Database,
  Download,
  Github,
  Layers,
  Linkedin,
  MapPin,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { portfolioData } from "../../data/portfolioData";

export default function HeroSection({ onSocialClick }) {
  const prefersReducedMotion = useReducedMotion();
  const navigate = useNavigate();
  const roles = portfolioData.profile.roles;
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return undefined;
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2600);
    return () => clearInterval(interval);
  }, [prefersReducedMotion, roles.length]);

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Intro, Role Animation, CTAs, Socials */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          {/* Availability badge */}
          <div className="mb-6 inline-flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1.5 font-mono text-xs font-medium text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {portfolioData.profile.availability}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-[#0d111a]/80 px-3 py-1.5 text-xs text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-sky-400" />
              {portfolioData.profile.location}
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="font-display text-4xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-sky-400 via-indigo-300 to-emerald-300 bg-clip-text text-transparent">
              {portfolioData.profile.name}.
            </span>
          </h1>

          {/* Animated Role Rotator */}
          <div className="mt-5 flex min-h-[40px] items-center gap-3 font-mono text-lg sm:text-2xl">
            <span className="text-sky-400">&gt;</span>
            <div className="relative h-8 overflow-hidden sm:h-9">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roles[roleIndex]}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -18 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block font-semibold text-slate-100"
                >
                  {roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
            <span className="inline-block h-6 w-[2px] animate-pulse bg-sky-400" aria-hidden="true" />
          </div>

          {/* Tagline */}
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {portfolioData.profile.tagline} Combining{" "}
            <span className="text-slate-200">MERN stack engineering</span>,{" "}
            <span className="text-slate-200">SQL &amp; Data Analytics</span>, and{" "}
            <span className="text-slate-200">AI integrations</span> to ship reliable products.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={scrollToProjects}
              className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-sky-400 via-sky-300 to-indigo-400 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition-all hover:shadow-sky-400/30"
            >
              Explore My Work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate("/resume")}
              className="inline-flex items-center gap-2.5 rounded-xl border border-slate-700/80 bg-[#0d111a]/90 px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition-colors hover:border-sky-400/50 hover:text-sky-300"
            >
              <Download className="h-4 w-4 text-sky-400" />
              Download Resume
            </motion.button>
          </div>

          {/* Social Links */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="mr-1 font-mono text-xs text-slate-500">CONNECT //</span>
            <button
              type="button"
              onClick={() => onSocialClick("github", "GitHub")}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0b0e15] px-4 py-2 text-xs font-medium text-slate-300 transition-all hover:-translate-y-0.5 hover:border-sky-400/40 hover:text-white"
            >
              <Github className="h-4 w-4" />
              GitHub
            </button>
            <button
              type="button"
              onClick={() => onSocialClick("linkedin", "LinkedIn")}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0b0e15] px-4 py-2 text-xs font-medium text-slate-300 transition-all hover:-translate-y-0.5 hover:border-sky-400/40 hover:text-white"
            >
              <Linkedin className="h-4 w-4 text-sky-400" />
              LinkedIn
            </button>
            <button
              type="button"
              onClick={() => onSocialClick("leetcode", "LeetCode")}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0b0e15] px-4 py-2 text-xs font-medium text-slate-300 transition-all hover:-translate-y-0.5 hover:border-amber-400/40 hover:text-white"
            >
              <Code2 className="h-4 w-4 text-amber-400" />
              LeetCode · 350+
            </button>
          </div>
        </motion.div>

        {/* Right Column: Animated Developer-Themed Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-5"
        >
          {/* Ambient glow behind visual */}
          <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-sky-500/15 via-indigo-500/10 to-emerald-500/15 blur-2xl" />

          <div className="glass-panel relative overflow-hidden rounded-2xl p-5 sm:p-6">
            {/* Window Header */}
            <div className="mb-4 flex items-center justify-between border-b border-slate-800/80 pb-3.5">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                <span className="ml-2 font-mono text-xs text-slate-400">
                  engineer.profile.ts
                </span>
              </div>
              <span className="inline-flex items-center gap-1 rounded-md border border-sky-400/20 bg-sky-400/10 px-2 py-0.5 font-mono text-[10px] text-sky-300">
                <Terminal className="h-3 w-3" />
                LIVE SPEC
              </span>
            </div>

            {/* Code Block Visual */}
            <pre className="overflow-x-auto font-mono text-xs leading-6 text-slate-300 sm:text-[13px]">
              <code>
                <span className="text-indigo-400">const</span>{" "}
                <span className="text-sky-300">developer</span>{" "}
                <span className="text-slate-500">=</span> {"{\n"}
                {"  "}name: <span className="text-emerald-300">&quot;Ghanshyam Prajapati&quot;</span>,{"\n"}
                {"  "}stack: [<span className="text-emerald-300">&quot;MongoDB&quot;</span>,{" "}
                <span className="text-emerald-300">&quot;Express&quot;</span>,{" "}
                <span className="text-emerald-300">&quot;React&quot;</span>,{" "}
                <span className="text-emerald-300">&quot;Node.js&quot;</span>],{"\n"}
                {"  "}analytics: [<span className="text-amber-300">&quot;SQL&quot;</span>,{" "}
                <span className="text-amber-300">&quot;EDA&quot;</span>,{" "}
                <span className="text-amber-300">&quot;KPI Modeling&quot;</span>],{"\n"}
                {"  "}integrations: [<span className="text-sky-300">&quot;Gemini AI&quot;</span>,{" "}
                <span className="text-sky-300">&quot;Razorpay&quot;</span>,{" "}
                <span className="text-sky-300">&quot;OAuth 2.0&quot;</span>],{"\n"}
                {"  "}problemSolving: <span className="text-indigo-300">&quot;350+ LeetCode&quot;</span>,{"\n"}
                {"  "}status: <span className="text-emerald-400">&quot;Open to Opportunities&quot;</span>{"\n"}
                {"};"}
              </code>
            </pre>

            {/* Architecture Layer Mini-Grid */}
            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-800/80 pt-4">
              <motion.div
                whileHover={{ y: -2 }}
                className="rounded-xl border border-slate-800/90 bg-[#080b11] p-3"
              >
                <div className="flex items-center gap-2 text-sky-400">
                  <Layers className="h-4 w-4" />
                  <span className="font-mono text-[11px] uppercase">Full Stack</span>
                </div>
                <p className="mt-1 text-xs font-semibold text-white">30+ REST APIs</p>
                <p className="text-[11px] text-slate-400">RBAC &amp; JWT Security</p>
              </motion.div>

              <motion.div
                whileHover={{ y: -2 }}
                className="rounded-xl border border-slate-800/90 bg-[#080b11] p-3"
              >
                <div className="flex items-center gap-2 text-amber-400">
                  <BarChart3 className="h-4 w-4" />
                  <span className="font-mono text-[11px] uppercase">Data Analyst</span>
                </div>
                <p className="mt-1 text-xs font-semibold text-white">SQL &amp; Insights</p>
                <p className="text-[11px] text-slate-400">Modeling &amp; EDA</p>
              </motion.div>

              <motion.div
                whileHover={{ y: -2 }}
                className="rounded-xl border border-slate-800/90 bg-[#080b11] p-3"
              >
                <div className="flex items-center gap-2 text-emerald-400">
                  <ShieldCheck className="h-4 w-4" />
                  <span className="font-mono text-[11px] uppercase">Web3 / ICP</span>
                </div>
                <p className="mt-1 text-xs font-semibold text-white">BlockseBlock</p>
                <p className="text-[11px] text-slate-400">Smart Contract UI</p>
              </motion.div>

              <motion.div
                whileHover={{ y: -2 }}
                className="rounded-xl border border-slate-800/90 bg-[#080b11] p-3"
              >
                <div className="flex items-center gap-2 text-indigo-400">
                  <Cpu className="h-4 w-4" />
                  <span className="font-mono text-[11px] uppercase">AI Powered</span>
                </div>
                <p className="mt-1 text-xs font-semibold text-white">Gemini API</p>
                <p className="text-[11px] text-slate-400">In-App Voice Assistant</p>
              </motion.div>
            </div>

            {/* Subtle database status strip */}
            <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-800/70 bg-[#07090e] px-3.5 py-2 font-mono text-[11px] text-slate-400">
              <span className="flex items-center gap-2">
                <Database className="h-3.5 w-3.5 text-emerald-400" />
                MongoDB · Mongoose · SQL
              </span>
              <span className="text-emerald-400">ready</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
