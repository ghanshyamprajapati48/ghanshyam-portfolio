import { useState } from "react";
import { motion } from "framer-motion";
import {
  Bookmark,
  CheckCircle2,
  CreditCard,
  ExternalLink,
  Film,
  Github,
  Heart,
  KeyRound,
  Layers,
  Mic,
  Server,
  ShieldCheck,
  Upload,
  Users,
  Video,
} from "lucide-react";
import { portfolioData } from "../../data/portfolioData";
import SectionHeading from "../ui/SectionHeading";

function EduSpherePreview() {
  const [activeTab, setActiveTab] = useState("dashboards");

  const tabs = [
    { id: "dashboards", label: "3 Role Dashboards" },
    { id: "auth-pay", label: "Auth & Razorpay" },
    { id: "ai-media", label: "Gemini AI & Media" },
  ];

  return (
    <div className="rounded-xl border border-slate-800/90 bg-[#07090f] p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
        <span className="font-mono text-[11px] text-sky-300">
          Interactive Architecture Preview
        </span>
        <div className="flex flex-wrap gap-1.5">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-lg px-2.5 py-1 font-mono text-[11px] transition-colors ${
                activeTab === tab.id
                  ? "bg-sky-400/20 text-sky-300 border border-sky-400/30"
                  : "bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === "dashboards" && (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          <div className="rounded-lg border border-slate-800 bg-[#0c1018] p-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-indigo-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              Admin
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">
              Platform governance, user roles, course moderation &amp; transaction logs.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-[#0c1018] p-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-sky-300">
              <Users className="h-3.5 w-3.5" />
              Educator
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">
              Course publishing, Cloudinary lecture uploads &amp; enrollment tracking.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-[#0c1018] p-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
              <Layers className="h-3.5 w-3.5" />
              Student
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">
              Course discovery, Razorpay checkout, lecture streaming &amp; reviews.
            </p>
          </div>
        </div>
      )}

      {activeTab === "auth-pay" && (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <div className="rounded-lg border border-slate-800 bg-[#0c1018] p-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-sky-300">
              <KeyRound className="h-3.5 w-3.5" />
              Multi-Flow Authentication
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">
              Email/password login, Google OAuth 2.0, JWT route protection &amp;
              encrypted forgot/reset password tokens.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-[#0c1018] p-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
              <CreditCard className="h-3.5 w-3.5" />
              Razorpay Verification
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">
              End-to-end checkout flow with server-side signature verification
              and normalized transaction records in MongoDB.
            </p>
          </div>
        </div>
      )}

      {activeTab === "ai-media" && (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <div className="rounded-lg border border-slate-800 bg-[#0c1018] p-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
              <Mic className="h-3.5 w-3.5" />
              Gemini AI Voice Assistant
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">
              In-app conversational voice assistant powered by Gemini API for
              interactive student support.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-[#0c1018] p-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-indigo-300">
              <Video className="h-3.5 w-3.5" />
              Cloudinary + 30+ REST APIs
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">
              Scalable video/image lecture storage paired with 30+ Express.js
              REST endpoints and Mongoose schemas.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function FoodDiscoveryPreview() {
  const [activeTab, setActiveTab] = useState("reels");

  return (
    <div className="rounded-xl border border-slate-800/90 bg-[#07090f] p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
        <span className="font-mono text-[11px] text-emerald-300">
          Interactive Architecture Preview
        </span>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setActiveTab("reels")}
            className={`rounded-lg px-2.5 py-1 font-mono text-[11px] transition-colors ${
              activeTab === "reels"
                ? "bg-emerald-400/20 text-emerald-300 border border-emerald-400/30"
                : "bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800"
            }`}
          >
            Reels UX Flow
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("api")}
            className={`rounded-lg px-2.5 py-1 font-mono text-[11px] transition-colors ${
              activeTab === "api"
                ? "bg-emerald-400/20 text-emerald-300 border border-emerald-400/30"
                : "bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800"
            }`}
          >
            REST &amp; JWT Layer
          </button>
        </div>
      </div>

      {activeTab === "reels" ? (
        <div className="grid grid-cols-3 gap-2.5">
          <div className="rounded-lg border border-slate-800 bg-[#0c1018] p-3">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
              <Film className="h-3.5 w-3.5" />
              Short Feed
            </div>
            <p className="mt-1.5 text-[11px] text-slate-400">
              Vertical swipe-style discovery optimized for mobile &amp; desktop.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-[#0c1018] p-3">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-300">
              <Heart className="h-3.5 w-3.5" />
              Like Action
            </div>
            <p className="mt-1.5 text-[11px] text-slate-400">
              Authenticated engagement synced to MongoDB documents.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-[#0c1018] p-3">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-sky-300">
              <Bookmark className="h-3.5 w-3.5" />
              Save Reels
            </div>
            <p className="mt-1.5 text-[11px] text-slate-400">
              Bookmark favorite dishes for quick revisit in user profile.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <div className="rounded-lg border border-slate-800 bg-[#0c1018] p-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-sky-300">
              <Upload className="h-3.5 w-3.5" />
              Video Upload Pipeline
            </div>
            <p className="mt-1.5 text-[11px] text-slate-400">
              Protected Express.js endpoints validating JWT tokens before persisting new food reels.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-[#0c1018] p-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-indigo-300">
              <Server className="h-3.5 w-3.5" />
              Mongoose Data Model
            </div>
            <p className="mt-1.5 text-[11px] text-slate-400">
              Clean RESTful schema relationships linking users, uploaded reels, likes, and saves.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProjectsSection({ onProjectLinkClick }) {
  return (
    <section id="projects" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Production-Minded Full-Stack Applications"
          subtitle="Built from schema design and secure REST APIs to responsive user interfaces and AI integrations."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {portfolioData.projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-6 sm:p-8"
            >
              <div>
                {/* Header Metadata */}
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border border-sky-400/25 bg-sky-400/10 px-3 py-1 font-mono text-[11px] font-medium text-sky-300">
                    {project.category}
                  </span>
                  <div className="flex gap-2">
                    {project.metrics.map((m) => (
                      <span
                        key={m.label}
                        className="rounded-lg border border-slate-800 bg-[#080b11] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        <strong className="text-white">{m.value}</strong> {m.label}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Title & Summary */}
                <h3 className="font-display text-2xl font-bold text-white">
                  {project.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-sky-300/90">
                  {project.subtitle}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {project.summary}
                </p>

                {/* Interactive Architecture Preview (no fake screenshots) */}
                <div className="mt-6">
                  {project.previewType === "edusphere" ? (
                    <EduSpherePreview />
                  ) : (
                    <FoodDiscoveryPreview />
                  )}
                </div>

                {/* Key Features */}
                <div className="mt-6">
                  <h4 className="mb-3 font-mono text-xs tracking-wider text-slate-400 uppercase">
                    Key Engineering Features
                  </h4>
                  <ul className="space-y-2">
                    {project.features.map((feat, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300 sm:text-sm"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack Badges */}
                <div className="mt-6">
                  <h4 className="mb-2.5 font-mono text-xs tracking-wider text-slate-400 uppercase">
                    Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-800 bg-[#090c14] px-2.5 py-1 font-mono text-xs text-slate-200 transition-colors hover:border-sky-400/40"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Project Action Buttons */}
              <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-800/80 pt-5">
                <button
                  type="button"
                  onClick={() => onProjectLinkClick(project, "live")}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-indigo-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-transform hover:scale-[1.01]"
                >
                  <ExternalLink className="h-4 w-4" />
                  Live Demo
                </button>
                <button
                  type="button"
                  onClick={() => onProjectLinkClick(project, "github")}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-700 bg-[#0b0f18] px-4 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-sky-400/50 hover:text-sky-300"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
