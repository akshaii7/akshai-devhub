import { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  Download,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone
} from "lucide-react";
import { AGENCY } from "../data/studioData";

const INITIAL_FORM = {
  name: "",
  email: "",
  company: "",
  service: "",
  message: "",
  _gotcha: ""
};

const SERVICE_OPTIONS = [
  "Business Website Development",
  "Personal Portfolio Website",
  "E-commerce Website Development",
  "Landing Page Development",
  "Custom Web Application Development",
  "Admin Dashboard & Management System",
  "Booking & Reservation Website",
  "Full Stack Website Development",
  "AI Chatbot & Integration",
  "API Development & Integration",
  "Other"
];

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [serverError, setServerError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim()) {
      next.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.service) next.service = "Please select a primary service.";
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = "Please share a brief overview (at least 10 characters).";
    }
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");

    if (form._gotcha) {
      setStatus("success");
      return;
    }

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus("loading");

    const formspreeEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;
    const emailJsService = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const emailJsTemplate = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const emailJsKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    try {
      if (formspreeEndpoint && !formspreeEndpoint.includes("your_form_id")) {
        const res = await fetch(formspreeEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            company: form.company.trim(),
            service: form.service,
            message: form.message.trim()
          })
        });
        if (!res.ok) throw new Error("Form submission failed.");
      } else if (
        emailJsService &&
        emailJsTemplate &&
        emailJsKey &&
        !emailJsService.includes("your_service_id")
      ) {
        const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            service_id: emailJsService,
            template_id: emailJsTemplate,
            user_id: emailJsKey,
            template_params: {
              from_name: form.name.trim(),
              from_email: form.email.trim(),
              company: form.company.trim(),
              service: form.service,
              message: form.message.trim()
            }
          })
        });
        if (!res.ok) throw new Error("EmailJS delivery failed.");
      } else {
        const res = await fetch(`https://formsubmit.co/ajax/${AGENCY.email}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            _subject: `Portfolio Inquiry from ${form.name.trim()}`,
            _captcha: "false",
            name: form.name.trim(),
            email: form.email.trim(),
            company: form.company.trim() || "Not provided",
            service: form.service,
            message: form.message.trim()
          })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || data.success === "false" || data.success === false) {
          throw new Error(
            data.message || `Email delivery failed. Please email directly at ${AGENCY.email}.`
          );
        }
      }

      setStatus("success");
      setForm(INITIAL_FORM);
    } catch (err) {
      setStatus("error");
      setServerError(
        err?.message ||
          `Something went wrong. You can email directly at ${AGENCY.email}.`
      );
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 scroll-mt-20 border-t border-white/10 px-5 py-32 sm:px-10"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-14 max-w-2xl">
          <span className="micro-label text-indigo-300/85">Get In Touch</span>
          <h2 className="mt-3 text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">
            Let&apos;s Connect
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-white/60 sm:text-base">
            Open to opportunities in Python Development, Full Stack Development, and Generative AI
            Development.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* LEFT: Akshai's Contact Details */}
          <div className="flex flex-col justify-between space-y-8 lg:col-span-5">
            <div className="glass-card space-y-6 rounded-3xl p-8">
              <div className="space-y-5">
                <a
                  href={`mailto:${AGENCY.email}`}
                  className="flex items-start gap-4 text-white/80 transition-colors hover:text-indigo-300"
                >
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-indigo-400" />
                  <div>
                    <div className="micro-label">Email</div>
                    <div className="mt-1 text-sm font-medium text-white">{AGENCY.email}</div>
                  </div>
                </a>

                <a
                  href={`tel:${AGENCY.phone.replace(/[^\d+]/g, "")}`}
                  className="flex items-start gap-4 text-white/80 transition-colors hover:text-indigo-300"
                >
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-indigo-400" />
                  <div>
                    <div className="micro-label">Phone / WhatsApp</div>
                    <div className="mt-1 text-sm font-medium text-white">{AGENCY.phone}</div>
                  </div>
                </a>

                <div className="flex items-start gap-4 text-white/80">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-indigo-400" />
                  <div>
                    <div className="micro-label">Location</div>
                    <div className="mt-1 text-sm text-white/80">{AGENCY.location}</div>
                  </div>
                </div>

                <div className="flex items-start gap-4 text-white/80">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-indigo-400" />
                  <div>
                    <div className="micro-label">Availability</div>
                    <div className="mt-1 text-sm text-white/80">{AGENCY.hours}</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 border-t border-white/10 pt-6">
                <a
                  href={AGENCY.resumeUrl}
                  download="Akshai_Krishna_Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-indigo-400 hover:bg-indigo-500/15"
                >
                  <Download className="h-3.5 w-3.5 text-indigo-300" />
                  <span>Download Resume</span>
                </a>

                <a
                  href={AGENCY.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-emerald-400/60 hover:bg-emerald-500/10"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4 px-2">
              <span className="micro-label mr-2">Profiles</span>
              <a
                href={AGENCY.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/65 transition-colors hover:border-indigo-400 hover:text-indigo-300"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${AGENCY.email}`}
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/65 transition-colors hover:border-indigo-400 hover:text-indigo-300"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* RIGHT: Clean Minimalist Form matching reference */}
          <div className="rounded-3xl border border-white/15 bg-black/90 p-7 sm:p-10 lg:col-span-7">
            {status === "success" ? (
              <div className="flex min-h-[360px] flex-col items-center justify-center text-center">
                <CheckCircle2 className="h-12 w-12 text-[#7C5CFF]" />
                <h3 className="mt-5 text-2xl font-semibold text-white">
                  Thanks! I&apos;ll be in touch soon.
                </h3>
                <p className="mt-2 max-w-sm text-sm text-white/60">
                  Your message has been received. Expect a reply within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-6 rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-white"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-8">
                {/* Honeypot anti-spam */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="_gotcha">Leave this field empty</label>
                  <input
                    id="_gotcha"
                    name="_gotcha"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form._gotcha}
                    onChange={handleChange}
                  />
                </div>

                {/* Row 1: NAME * | EMAIL ADDRESS * */}
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-[11px] font-bold uppercase tracking-[0.14em] text-white/90"
                    >
                      NAME *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      className="mt-3 w-full cursor-text border-b border-white/10 bg-transparent pb-2.5 text-sm text-white placeholder-white/45 outline-none transition-colors focus:border-[#7C5CFF]"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-[11px] font-bold uppercase tracking-[0.14em] text-white/90"
                    >
                      EMAIL ADDRESS *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className="mt-3 w-full cursor-text border-b border-white/10 bg-transparent pb-2.5 text-sm text-white placeholder-white/45 outline-none transition-colors focus:border-[#7C5CFF]"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                    )}
                  </div>
                </div>

                {/* Row 2: COMPANY / WEBSITE | PRIMARY SERVICE * */}
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="company"
                      className="block text-[11px] font-bold uppercase tracking-[0.14em] text-white/90"
                    >
                      COMPANY / WEBSITE
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      value={form.company}
                      onChange={handleChange}
                      placeholder="yourcompany.com"
                      className="mt-3 w-full cursor-text border-b border-white/10 bg-transparent pb-2.5 text-sm text-white placeholder-white/45 outline-none transition-colors focus:border-[#7C5CFF]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="service"
                      className="block text-[11px] font-bold uppercase tracking-[0.14em] text-white/90"
                    >
                      PRIMARY SERVICE *
                    </label>
                    <div className="relative mt-3 border-b border-white/10 focus-within:border-[#7C5CFF]">
                      <select
                        id="service"
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.service)}
                        className={`w-full appearance-none cursor-pointer bg-transparent pb-2.5 pr-7 text-sm outline-none ${
                          form.service ? "text-white" : "text-white/55"
                        }`}
                      >
                        <option value="" disabled className="bg-zinc-950 text-white/60">
                          Select a service
                        </option>
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt} className="bg-zinc-950 text-white">
                            {opt}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        className="pointer-events-none absolute right-0 top-1 h-4 w-4 text-white/55"
                        aria-hidden="true"
                      />
                    </div>
                    {errors.service && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.service}</p>
                    )}
                  </div>
                </div>

                {/* Row 3: PROJECT BRIEF & GOALS * */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-[11px] font-bold uppercase tracking-[0.14em] text-white/90"
                  >
                    PROJECT BRIEF &amp; GOALS *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project, requirements and goals..."
                    aria-invalid={Boolean(errors.message)}
                    className="mt-3 w-full cursor-text resize-y border-b border-white/10 bg-transparent pb-2.5 text-sm text-white placeholder-white/45 outline-none transition-colors focus:border-[#7C5CFF]"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                  )}
                </div>

                {status === "error" && (
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs text-rose-300">
                    <span>{serverError}</span>
                    <a
                      href={`mailto:${AGENCY.email}?subject=${encodeURIComponent(
                        `Portfolio Inquiry (${form.service || "Project"})`
                      )}&body=${encodeURIComponent(
                        `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company}\n\n${form.message}`
                      )}`}
                      className="font-semibold text-white underline"
                    >
                      Open in Mail App
                    </a>
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-violet-600 py-2.5 pl-7 pr-2.5 text-xs font-semibold text-white shadow-[0_0_35px_rgba(139,92,246,0.45)] transition-colors hover:bg-violet-500 disabled:opacity-60"
                  >
                    <span>
                      {status === "loading" ? "Sending Message..." : "Send Message"}
                    </span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-black">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
