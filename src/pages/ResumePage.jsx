import { ArrowLeft, Download, Mail, MapPin, Phone, Printer } from "lucide-react";
import { Link } from "react-router-dom";
import { portfolioData } from "../data/portfolioData";

export default function ResumePage() {
  const handlePrint = () => {
    window.print();
  };

  const handleDownloadText = () => {
    const lines = [
      portfolioData.profile.name.toUpperCase(),
      `${portfolioData.profile.location} | ${portfolioData.profile.phone} | ${portfolioData.profile.email}`,
      "",
      "SUMMARY",
      ...portfolioData.about.paragraphs,
      "",
      "TECHNICAL SKILLS",
      ...portfolioData.skillGroups.map(
        (g) => `${g.category}: ${g.skills.map((s) => s.name).join(", ")}`
      ),
      "",
      "PROJECTS",
      ...portfolioData.projects.flatMap((p) => [
        `${p.title} (${p.techStack.join(", ")})`,
        ...p.features.map((f) => `  - ${f}`),
        "",
      ]),
      "EXPERIENCE",
      ...portfolioData.experience.flatMap((e) => [
        `${e.role} — ${e.organization} (${e.period})`,
        ...e.highlights.map((h) => `  - ${h}`),
        "",
      ]),
      "EDUCATION",
      ...portfolioData.education.map(
        (ed) => `${ed.degree} | ${ed.institution} (${ed.period}) | ${ed.score}`
      ),
      "",
      "ACHIEVEMENTS",
      ...portfolioData.achievements.map((a) => `  - ${a.title} (${a.subtitle})`),
      "",
      "CERTIFICATIONS",
      ...portfolioData.certifications.map((c) => `  - ${c.title} — ${c.issuer}`),
    ];

    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Ghanshyam_Prajapati_Resume.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="relative z-10 min-h-screen px-4 pt-24 pb-16 sm:px-6 lg:px-8">
      {/* Top Action Bar */}
      <div className="no-print mx-auto mb-6 flex max-w-4xl flex-wrap items-center justify-between gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0d111a] px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-sky-400/40 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </Link>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleDownloadText}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-[#0d111a] px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-sky-400/40 hover:text-white"
          >
            <Download className="h-4 w-4 text-sky-400" />
            Download (.txt)
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 rounded-xl bg-sky-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-300"
          >
            <Printer className="h-4 w-4" />
            Print / Save as PDF
          </button>
        </div>
      </div>

      {/* ATS-Clean Printable Resume Sheet */}
      <article className="print-sheet mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-8 text-slate-900 shadow-2xl sm:p-12">
        {/* Header */}
        <header className="border-b border-slate-300 pb-5 text-center">
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-950 uppercase">
            {portfolioData.profile.name}
          </h1>
          <p className="mt-1 text-sm font-medium text-slate-700">
            MERN Stack Developer · Full Stack Developer · Software Engineer · Data Analyst
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              {portfolioData.profile.location}
            </span>
            <span className="inline-flex items-center gap-1">
              <Phone className="h-3.5 w-3.5" />
              {portfolioData.profile.phone}
            </span>
            <a
              href={`mailto:${portfolioData.profile.email}`}
              className="inline-flex items-center gap-1 text-sky-700 underline"
            >
              <Mail className="h-3.5 w-3.5" />
              {portfolioData.profile.email}
            </a>
          </div>
        </header>

        {/* Summary */}
        <section className="mt-5">
          <h2 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-slate-800 uppercase">
            Summary
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
            {portfolioData.about.paragraphs[0]} {portfolioData.about.paragraphs[1]}{" "}
            {portfolioData.about.paragraphs[2]}
          </p>
        </section>

        {/* Technical Skills */}
        <section className="mt-5">
          <h2 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-slate-800 uppercase">
            Technical Skills
          </h2>
          <div className="mt-2 space-y-1 text-xs text-slate-700 sm:text-sm">
            {portfolioData.skillGroups.map((group) => (
              <p key={group.id}>
                <strong className="text-slate-900">{group.category}:</strong>{" "}
                {group.skills.map((s) => s.name).join(", ")}
              </p>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="mt-5">
          <h2 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-slate-800 uppercase">
            Projects
          </h2>
          <div className="mt-3 space-y-4">
            {portfolioData.projects.map((project) => (
              <div key={project.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold text-slate-900">
                    {project.title}
                  </h3>
                  <span className="text-xs font-medium text-slate-600">
                    {project.techStack.join(", ")}
                  </span>
                </div>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs leading-relaxed text-slate-700">
                  {project.features.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="mt-5">
          <h2 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-slate-800 uppercase">
            Experience
          </h2>
          <div className="mt-2 space-y-3">
            {portfolioData.experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold text-slate-900">
                    {exp.role} — {exp.organization}
                  </h3>
                  <span className="text-xs font-semibold text-slate-700">
                    {exp.period}
                  </span>
                </div>
                <ul className="mt-1 list-disc space-y-1 pl-5 text-xs leading-relaxed text-slate-700">
                  {exp.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="mt-5">
          <h2 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-slate-800 uppercase">
            Education
          </h2>
          <div className="mt-2 space-y-2">
            {portfolioData.education.map((edu) => (
              <div
                key={edu.id}
                className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-slate-700"
              >
                <div>
                  <strong className="text-slate-900">{edu.institution}</strong> —{" "}
                  {edu.degree} ({edu.score})
                </div>
                <span className="font-medium text-slate-700">
                  {edu.period} · {edu.location}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Achievements & Certifications */}
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <section>
            <h2 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-slate-800 uppercase">
              Achievements
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-slate-700">
              {portfolioData.achievements.map((a) => (
                <li key={a.id}>
                  <strong>{a.title}</strong> ({a.subtitle})
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-slate-800 uppercase">
              Certifications
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-slate-700">
              {portfolioData.certifications.map((c) => (
                <li key={c.id}>
                  {c.title} — <strong>{c.issuer}</strong>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </article>
    </div>
  );
}
