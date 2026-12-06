import { useState } from "react";
import { motion } from "framer-motion";
import { Terminal, UserCheck } from "lucide-react";
import { portfolioData } from "../../data/portfolioData";
import SectionHeading from "../ui/SectionHeading";

const terminalCommands = {
  whoami: [
    "Ghanshyam Prajapati — Ghaziabad, Uttar Pradesh, India",
    "B.Tech CSE (2022–2026) · Nitra Technical Campus (A.K.T.U.)",
    "Roles: MERN Stack Developer | Software Engineer | Data Analyst",
  ],
  stack: [
    "Frontend : React.js, Redux Toolkit, Tailwind CSS, HTML5, CSS3",
    "Backend  : Node.js, Express.js, REST APIs, JWT, RBAC",
    "Database : MongoDB, Mongoose, SQL",
    "Cloud/AI : Razorpay, Cloudinary, Google OAuth 2.0, Gemini API",
  ],
  "data-analyst": [
    "Core     : SQL Querying, Joins, Aggregations, Normalized Modeling",
    "Workflow : Data Cleaning, Exploratory Data Analysis (EDA), KPI Reporting",
    "Impact   : Connecting backend transaction & user data to clear product insights",
  ],
  projects: [
    "[1] EduSphere — AI-Powered Course Marketplace (30+ APIs, 3 Roles, Gemini AI)",
    "[2] Food Discovery — Reels-style Short Video App (JWT, Upload, Like & Save)",
    "[3] BlockseBlock — ICP Blockchain Healthcare Platform (Internship)",
  ],
  contact: [
    `Email    : ${portfolioData.profile.email}`,
    `Phone    : ${portfolioData.profile.phone}`,
    `Status   : ${portfolioData.profile.availability}`,
  ],
};

export default function AboutSection() {
  const [activeCmd, setActiveCmd] = useState("whoami");
  const [history, setHistory] = useState([
    { cmd: "whoami", lines: terminalCommands.whoami },
  ]);

  const runCommand = (cmd) => {
    setActiveCmd(cmd);
    setHistory((prev) => [
      ...prev.slice(-2),
      { cmd, lines: terminalCommands[cmd] },
    ]);
  };

  return (
    <section id="about" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title={portfolioData.about.headline}
          subtitle="Bridging scalable full-stack engineering with analytical clarity."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Bio & Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-between gap-6 lg:col-span-6"
          >
            <div className="glass-panel rounded-2xl p-6 sm:p-8">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/10 text-sky-400">
                  <UserCheck className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    Engineering Profile
                  </h3>
                  <p className="font-mono text-xs text-slate-400">
                    Full Stack · Backend · Data Analytics
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {portfolioData.about.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {/* Target roles chips */}
              <div className="mt-6 border-t border-slate-800/80 pt-5">
                <p className="mb-2.5 font-mono text-xs tracking-wider text-slate-400 uppercase">
                  Targeting Roles
                </p>
                <div className="flex flex-wrap gap-2">
                  {portfolioData.profile.targetRoles.map((role) => (
                    <span
                      key={role}
                      className="rounded-lg border border-slate-800 bg-[#080b11] px-3 py-1 font-mono text-xs text-slate-200"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Key Metric Tiles */}
            <div className="grid grid-cols-2 gap-4">
              {portfolioData.about.highlights.map((item) => (
                <div
                  key={item.label}
                  className="glass-panel glass-panel-hover rounded-2xl p-4 sm:p-5"
                >
                  <div className="font-display text-2xl font-bold text-white sm:text-3xl">
                    {item.value}
                  </div>
                  <div className="mt-1 text-xs font-semibold text-sky-300 sm:text-sm">
                    {item.label}
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] text-slate-500">
                    {item.detail}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Terminal-Inspired Introduction Widget */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="glass-panel flex h-full flex-col overflow-hidden rounded-2xl">
              {/* Terminal Top Bar */}
              <div className="flex items-center justify-between border-b border-slate-800/80 bg-[#090c12] px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 flex items-center gap-1.5 font-mono text-xs text-slate-300">
                    <Terminal className="h-3.5 w-3.5 text-sky-400" />
                    ghanshyam@portfolio:~
                  </span>
                </div>
                <span className="font-mono text-[11px] text-slate-500">
                  interactive-cli
                </span>
              </div>

              {/* Command Selector Buttons */}
              <div className="flex flex-wrap items-center gap-2 border-b border-slate-800/70 bg-[#0b0e16] px-5 py-3">
                <span className="mr-1 font-mono text-[11px] text-slate-500">
                  run:
                </span>
                {Object.keys(terminalCommands).map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={() => runCommand(cmd)}
                    className={`rounded-lg px-2.5 py-1 font-mono text-xs transition-all ${
                      activeCmd === cmd
                        ? "border border-sky-400/40 bg-sky-400/15 text-sky-300"
                        : "border border-slate-800 bg-[#07090e] text-slate-400 hover:border-slate-700 hover:text-slate-200"
                    }`}
                  >
                    $ {cmd}
                  </button>
                ))}
              </div>

              {/* Terminal Output Body */}
              <div className="flex-1 space-y-5 bg-[#06080c] p-5 font-mono text-xs leading-relaxed sm:p-6 sm:text-[13px]">
                {history.map((entry, index) => (
                  <motion.div
                    key={`${entry.cmd}-${index}`}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-1.5"
                  >
                    <div className="flex items-center gap-2 text-slate-400">
                      <span className="text-emerald-400">➜</span>
                      <span className="text-sky-400">~</span>
                      <span className="text-white">{entry.cmd}</span>
                    </div>
                    <div className="space-y-1 border-l border-slate-800 pl-3.5 text-slate-300">
                      {entry.lines.map((line, lineIdx) => (
                        <p key={lineIdx}>{line}</p>
                      ))}
                    </div>
                  </motion.div>
                ))}

                <div className="flex items-center gap-2 pt-2 text-slate-500">
                  <span className="text-emerald-400">➜</span>
                  <span className="text-sky-400">~</span>
                  <span className="inline-block h-4 w-2 animate-pulse bg-sky-400/80" />
                  <span className="text-[11px]">Click any command above to inspect profile</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
