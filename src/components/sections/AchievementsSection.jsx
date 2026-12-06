import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Award,
  BadgeCheck,
  Code2,
  ExternalLink,
  Flame,
  Trophy,
} from "lucide-react";
import { portfolioData } from "../../data/portfolioData";
import SectionHeading from "../ui/SectionHeading";

function AnimatedCounter({ target, suffix = "" }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!isInView) return undefined;
    let start = 0;
    const duration = 1100;
    const startTime = performance.now();
    let rafId;

    const update = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      start = Math.round(eased * target);
      setValue(start);
      if (progress < 1) {
        rafId = requestAnimationFrame(update);
      }
    };

    rafId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

export default function AchievementsSection({ onSocialClick }) {
  return (
    <section id="achievements" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Achievements & Coding Activity"
          title="Problem Solving, Hackathons & Certifications"
          subtitle="Consistent algorithmic practice across 350+ problems paired with real-world hackathon sprints and verified certifications."
        />

        {/* Achievement Counters / Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {portfolioData.achievements.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className="glass-panel glass-panel-hover relative overflow-hidden rounded-2xl p-6"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="rounded-full border border-amber-400/25 bg-amber-400/10 px-3 py-1 font-mono text-[11px] font-medium text-amber-300">
                  {item.badge}
                </span>
                <Trophy className="h-5 w-5 text-amber-400" />
              </div>

              <div className="font-display text-4xl font-bold tracking-tight text-white">
                {item.displayLabel ? (
                  item.displayLabel
                ) : (
                  <AnimatedCounter target={item.count} suffix={item.suffix} />
                )}
              </div>

              <h3 className="font-display mt-2 text-lg font-semibold text-slate-100">
                {item.title}
              </h3>
              <p className="font-mono text-xs text-sky-300">{item.subtitle}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Coding Activity / LeetCode Statistics Panel */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="glass-panel mt-8 rounded-2xl p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-400/25 bg-amber-400/10 text-amber-300">
                <Code2 className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  LeetCode &amp; Algorithmic Focus
                </h3>
                <p className="text-sm text-slate-400">
                  350+ problems solved across C++, JavaScript, and SQL
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSocialClick("leetcode", "LeetCode")}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-amber-400/30 bg-amber-400/10 px-4 py-2.5 text-xs font-semibold text-amber-300 transition-colors hover:bg-amber-400/20 sm:text-sm"
            >
              <Flame className="h-4 w-4" />
              View LeetCode Profile
              <ExternalLink className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {portfolioData.dsaFocusAreas.map((area) => (
              <div
                key={area.topic}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-800/90 bg-[#080b11] px-4 py-3.5"
              >
                <span className="text-sm font-medium text-slate-200">
                  {area.topic}
                </span>
                <span className="shrink-0 rounded-md border border-slate-700 bg-slate-900 px-2 py-0.5 font-mono text-[11px] text-sky-300">
                  {area.language}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Certifications Section */}
        <div id="certifications" className="mt-16">
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-400/25 bg-indigo-400/10 text-indigo-300">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold text-white">
                Certifications &amp; Credentials
              </h3>
              <p className="font-mono text-xs text-slate-400">
                Verified coursework, internships, and hackathon credentials
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {portfolioData.certifications.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                whileHover={{ y: -3 }}
                className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="rounded-md border border-indigo-400/20 bg-indigo-400/10 px-2.5 py-0.5 font-mono text-[10px] text-indigo-300 uppercase">
                      {cert.category}
                    </span>
                    <BadgeCheck className="h-4 w-4 text-emerald-400" />
                  </div>
                  <h4 className="font-display text-base font-semibold text-white">
                    {cert.title}
                  </h4>
                  <p className="mt-1 font-mono text-xs text-sky-300">
                    {cert.issuer}
                  </p>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-400">
                  {cert.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
