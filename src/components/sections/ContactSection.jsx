import { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Code2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { portfolioData } from "../../data/portfolioData";
import SectionHeading from "../ui/SectionHeading";

export default function ContactSection({ onSocialClick }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "Full Stack / MERN Role",
    message: "",
  });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedForm, setCopiedForm] = useState(false);
  const [status, setStatus] = useState(null);
  const [directOpened, setDirectOpened] = useState(false);

  const buildEmailLinks = ({ subject, body }) => {
    const email = portfolioData.profile.email;
    const encodedSubject = encodeURIComponent(subject);
    const encodedBody = encodeURIComponent(body);
    return {
      gmailUrl: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
        email
      )}&su=${encodedSubject}&body=${encodedBody}`,
      mailtoUrl: `mailto:${email}?subject=${encodedSubject}&body=${encodedBody}`,
    };
  };

  const directEmailLinks = buildEmailLinks({
    subject: "Opportunity for Ghanshyam Prajapati",
    body: "Hi Ghanshyam,\n\nI came across your portfolio and would like to connect regarding an opportunity.\n",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status?.type === "error") setStatus(null);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({
        type: "error",
        text: "Please fill out your name, email, and message before sending.",
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      setStatus({
        type: "error",
        text: "Please enter a valid email address.",
      });
      return;
    }

    const subject = `[Portfolio Inquiry] ${form.role} — from ${form.name.trim()}`;
    const body = `Hi Ghanshyam,\n\nName: ${form.name.trim()}\nEmail: ${form.email.trim()}\nTopic: ${form.role}\n\nMessage:\n${form.message.trim()}\n`;
    const links = buildEmailLinks({ subject, body });

    window.open(links.gmailUrl, "_blank", "noopener,noreferrer");

    setStatus({
      type: "success",
      text: "Opening Gmail compose with your pre-filled message.",
      links,
    });
  };

  const handleCopyMessage = async () => {
    const formatted = `To: ${portfolioData.profile.email}\nSubject: ${form.role} — from ${form.name || "Recruiter"}\n\n${form.message || "Hi Ghanshyam, I would like to connect regarding an opportunity."}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedForm(true);
      setTimeout(() => setCopiedForm(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <section id="contact" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Have an opportunity? Let's build something amazing together."
          subtitle="Open to Full Stack Developer, MERN Developer, Backend, Frontend, SDE-1, and Data Analyst roles."
          align="center"
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Direct Contact Details & Socials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="flex flex-col justify-between gap-6 lg:col-span-5"
          >
            <div className="glass-panel rounded-2xl p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-white">
                Direct Contact
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Recruiters, hiring managers, and engineering leads can reach me
                directly via email or phone for interviews, technical
                discussions, or live project walkthroughs.
              </p>

              <div className="mt-6 space-y-4">
                {/* Email Card */}
                <div className="rounded-xl border border-slate-800 bg-[#080b11] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-400/10 text-sky-400">
                        <Mail className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] text-slate-500">
                          EMAIL
                        </p>
                        <a
                          href={`mailto:${portfolioData.profile.email}`}
                          className="block truncate text-sm font-medium text-slate-100 hover:text-sky-300"
                        >
                          {portfolioData.profile.email}
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="shrink-0 rounded-lg border border-slate-700 bg-slate-900 p-2 text-slate-300 transition-colors hover:border-sky-400/50 hover:text-white"
                    >
                      {copiedEmail ? (
                        <Check className="h-4 w-4 text-emerald-400" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Phone Card */}
                <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-[#080b11] p-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-400/10 text-emerald-400">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] text-slate-500">PHONE</p>
                    <a
                      href={`tel:${portfolioData.profile.phone.replace(/-/g, "")}`}
                      className="text-sm font-medium text-slate-100 hover:text-emerald-300"
                    >
                      {portfolioData.profile.phone}
                    </a>
                  </div>
                </div>

                {/* Location Card */}
                <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-[#080b11] p-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-400/10 text-indigo-400">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] text-slate-500">
                      LOCATION
                    </p>
                    <p className="text-sm font-medium text-slate-100">
                      {portfolioData.profile.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Email CTA + Social Buttons */}
              <div className="mt-6 space-y-3 border-t border-slate-800/80 pt-6">
                <a
                  href={directEmailLinks.gmailUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setDirectOpened(true)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-indigo-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/15 transition-transform hover:scale-[1.01]"
                >
                  <Mail className="h-4 w-4" />
                  Email Ghanshyam Directly
                </a>

                {directOpened && (
                  <p className="text-center text-xs text-slate-400">
                    Opened in Gmail.{" "}
                    <a
                      href={directEmailLinks.mailtoUrl}
                      className="text-sky-400 underline hover:text-sky-300"
                    >
                      Use default mail app instead
                    </a>
                  </p>
                )}

                <div className="grid grid-cols-3 gap-2.5">
                  <button
                    type="button"
                    onClick={() => onSocialClick("github", "GitHub")}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-800 bg-[#080b11] px-3 py-2.5 text-xs font-medium text-slate-300 transition-colors hover:border-sky-400/40 hover:text-white"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub
                  </button>
                  <button
                    type="button"
                    onClick={() => onSocialClick("linkedin", "LinkedIn")}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-800 bg-[#080b11] px-3 py-2.5 text-xs font-medium text-slate-300 transition-colors hover:border-sky-400/40 hover:text-white"
                  >
                    <Linkedin className="h-3.5 w-3.5 text-sky-400" />
                    LinkedIn
                  </button>
                  <button
                    type="button"
                    onClick={() => onSocialClick("leetcode", "LeetCode")}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-800 bg-[#080b11] px-3 py-2.5 text-xs font-medium text-slate-300 transition-colors hover:border-amber-400/40 hover:text-white"
                  >
                    <Code2 className="h-3.5 w-3.5 text-amber-400" />
                    LeetCode
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Interactive Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              noValidate
              onSubmit={handleSubmit}
              className="glass-panel flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8"
            >
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Send a Message
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  Compose your inquiry below to launch a pre-filled email or copy
                  the formatted note.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-xs text-slate-300"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Recruiter / Hiring Manager"
                      className="w-full rounded-xl border border-slate-800 bg-[#07090f] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-sky-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-xs text-slate-300"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-slate-800 bg-[#07090f] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-sky-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-role"
                    className="mb-1.5 block font-mono text-xs text-slate-300"
                  >
                    Opportunity / Topic
                  </label>
                  <select
                    id="contact-role"
                    name="role"
                    value={form.role}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-800 bg-[#07090f] px-4 py-3 text-sm text-white transition-colors focus:border-sky-400 focus:outline-none"
                  >
                    <option value="Full Stack / MERN Role">
                      Full Stack / MERN Developer Role
                    </option>
                    <option value="Software Engineer / SDE-1 Role">
                      Software Engineer / SDE-1 Role
                    </option>
                    <option value="Data Analyst Role">
                      Data Analyst Role
                    </option>
                    <option value="Backend / Frontend Developer Role">
                      Backend / Frontend Developer Role
                    </option>
                    <option value="Freelance / Project Collaboration">
                      Project Collaboration / Walkthrough
                    </option>
                  </select>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-xs text-slate-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Share role details, interview availability, or project requirements..."
                    className="w-full resize-none rounded-xl border border-slate-800 bg-[#07090f] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-sky-400 focus:outline-none"
                  />
                </div>

                {status && (
                  <div
                    className={`mt-3 rounded-xl border px-4 py-3 text-xs ${
                      status.type === "error"
                        ? "border-rose-400/30 bg-rose-500/10 text-rose-200"
                        : "border-sky-400/25 bg-sky-400/10 text-sky-200"
                    }`}
                  >
                    <p>{status.text}</p>
                    {status.links && (
                      <div className="mt-2 flex flex-wrap gap-3">
                        <a
                          href={status.links.gmailUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-sky-300 underline hover:text-sky-200"
                        >
                          Open in Gmail
                        </a>
                        <a
                          href={status.links.mailtoUrl}
                          className="font-semibold text-slate-300 underline hover:text-white"
                        >
                          Open Default Mail App
                        </a>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-300"
                >
                  <Send className="h-4 w-4" />
                  Send via Email
                </button>
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-[#090d15] px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
                >
                  {copiedForm ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" />
                      Copied Note
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copy Note
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
