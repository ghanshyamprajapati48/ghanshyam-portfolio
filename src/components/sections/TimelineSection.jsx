import { motion } from "framer-motion";
import { Briefcase, Calendar, GraduationCap, MapPin } from "lucide-react";
import { portfolioData } from "../../data/portfolioData";
import SectionHeading from "../ui/SectionHeading";

export default function TimelineSection() {
  return (
    <section id="timeline" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience & Education"
          title="Journey & Academic Foundation"
          subtitle="Hands-on Web3 & full-stack internship experience built on a strong Computer Science engineering curriculum."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Experience Column */}
          <div className="lg:col-span-5">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-400/10 text-emerald-300">
                <Briefcase className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Experience
                </h3>
                <p className="font-mono text-xs text-slate-400">
                  Industry &amp; Internship Work
                </p>
              </div>
            </div>

            <div className="relative space-y-6 border-l border-slate-800 pl-6">
              {portfolioData.experience.map((exp, idx) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  className="glass-panel glass-panel-hover relative rounded-2xl p-6"
                >
                  {/* Timeline node */}
                  <span
                    className="absolute top-7 -left-[31px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-emerald-400 bg-[#06070a]"
                    aria-hidden="true"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-0.5 font-mono text-[11px] font-medium text-emerald-300">
                      {exp.type}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                      <Calendar className="h-3.5 w-3.5 text-emerald-400" />
                      {exp.period}
                    </span>
                  </div>

                  <h4 className="font-display mt-3 text-xl font-bold text-white">
                    {exp.role}
                  </h4>
                  <p className="text-sm font-semibold text-sky-300">
                    {exp.organization}
                  </p>

                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-300">
                    {exp.highlights.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-slate-800 bg-[#080b11] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education Column */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-400/10 text-sky-300">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Education
                </h3>
                <p className="font-mono text-xs text-slate-400">
                  Academic Milestones
                </p>
              </div>
            </div>

            <div className="relative space-y-6 border-l border-slate-800 pl-6">
              {portfolioData.education.map((edu, idx) => (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  className="glass-panel glass-panel-hover relative rounded-2xl p-6"
                >
                  {/* Timeline node */}
                  <span
                    className="absolute top-7 -left-[31px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-sky-400 bg-[#06070a]"
                    aria-hidden="true"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-sky-300">
                      <Calendar className="h-3.5 w-3.5" />
                      {edu.period}
                    </span>
                    <span className="rounded-lg border border-indigo-400/25 bg-indigo-400/10 px-3 py-1 font-mono text-xs font-semibold text-indigo-300">
                      {edu.score}
                    </span>
                  </div>

                  <h4 className="font-display mt-3 text-lg font-bold text-white sm:text-xl">
                    {edu.degree}
                  </h4>

                  <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-300">
                    <span className="font-medium text-slate-200">
                      {edu.institution}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                      <MapPin className="h-3.5 w-3.5 text-sky-400" />
                      {edu.location}
                    </span>
                  </div>

                  {edu.highlights?.length > 0 && (
                    <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
                      {edu.highlights.map((line, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-sky-400" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
