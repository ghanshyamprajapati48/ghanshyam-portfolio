import { useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  Braces,
  Code,
  Database,
  Layout,
  PlugZap,
  Server,
  Wrench,
} from "lucide-react";
import { portfolioData } from "../../data/portfolioData";
import SectionHeading from "../ui/SectionHeading";

const categoryIcons = {
  languages: Code,
  frontend: Layout,
  backend: Server,
  database: Database,
  "data-analytics": BarChart3,
  integrations: PlugZap,
  tools: Wrench,
};

const accentStyles = {
  sky: {
    badge: "border-sky-400/25 bg-sky-400/10 text-sky-300",
    glow: "hover:border-sky-400/40",
    dot: "bg-sky-400",
  },
  indigo: {
    badge: "border-indigo-400/25 bg-indigo-400/10 text-indigo-300",
    glow: "hover:border-indigo-400/40",
    dot: "bg-indigo-400",
  },
  emerald: {
    badge: "border-emerald-400/25 bg-emerald-400/10 text-emerald-300",
    glow: "hover:border-emerald-400/40",
    dot: "bg-emerald-400",
  },
  cyan: {
    badge: "border-cyan-400/25 bg-cyan-400/10 text-cyan-300",
    glow: "hover:border-cyan-400/40",
    dot: "bg-cyan-400",
  },
  amber: {
    badge: "border-amber-400/25 bg-amber-400/10 text-amber-300",
    glow: "hover:border-amber-400/40",
    dot: "bg-amber-400",
  },
  violet: {
    badge: "border-violet-400/25 bg-violet-400/10 text-violet-300",
    glow: "hover:border-violet-400/40",
    dot: "bg-violet-400",
  },
  slate: {
    badge: "border-slate-500/30 bg-slate-500/10 text-slate-300",
    glow: "hover:border-slate-500/40",
    dot: "bg-slate-400",
  },
};

export default function SkillsSection() {
  const [selectedGroup, setSelectedGroup] = useState("all");

  const visibleGroups =
    selectedGroup === "all"
      ? portfolioData.skillGroups
      : portfolioData.skillGroups.filter((g) => g.id === selectedGroup);

  return (
    <section id="skills" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Full-Stack Engineering Meets Data Analytics"
          subtitle="A modular toolkit spanning frontend interfaces, backend APIs, relational & NoSQL databases, SQL analytics, AI integrations, and modern deployment."
        />

        {/* Interactive Filter Tabs */}
        <div className="mb-10 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedGroup("all")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
              selectedGroup === "all"
                ? "bg-sky-400 font-semibold text-slate-950 shadow-md shadow-sky-500/20"
                : "border border-slate-800 bg-[#0b0e15] text-slate-400 hover:border-slate-700 hover:text-white"
            }`}
          >
            <Braces className="h-3.5 w-3.5" />
            All Categories
          </button>
          {portfolioData.skillGroups.map((group) => {
            const Icon = categoryIcons[group.id] || Code;
            const active = selectedGroup === group.id;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => setSelectedGroup(group.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                  active
                    ? "bg-sky-400 font-semibold text-slate-950 shadow-md shadow-sky-500/20"
                    : "border border-slate-800 bg-[#0b0e15] text-slate-400 hover:border-slate-700 hover:text-white"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {group.category}
              </button>
            );
          })}
        </div>

        {/* Skill Cards Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleGroups.map((group, idx) => {
            const Icon = categoryIcons[group.id] || Code;
            const style = accentStyles[group.accent] || accentStyles.sky;

            return (
              <motion.div
                key={group.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className={`glass-panel rounded-2xl p-6 transition-all duration-300 ${style.glow}`}
              >
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border ${style.badge}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-white">
                        {group.category}
                      </h3>
                      <p className="font-mono text-[11px] text-slate-500">
                        {group.skills.length} capabilities
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mb-5 text-xs leading-relaxed text-slate-400 sm:text-sm">
                  {group.description}
                </p>

                {/* Animated Skill Badges */}
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <motion.div
                      key={skill.name}
                      whileHover={{ y: -2, scale: 1.03 }}
                      transition={{ duration: 0.16 }}
                      className="group flex items-center gap-2 rounded-xl border border-slate-800/90 bg-[#080b11] px-3 py-1.5 text-xs transition-colors hover:border-slate-600"
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                      <span className="font-medium text-slate-200 group-hover:text-white">
                        {skill.name}
                      </span>
                      <span className="hidden font-mono text-[10px] text-slate-500 sm:inline">
                        · {skill.level}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
