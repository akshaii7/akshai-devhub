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
import MagneticButton from "./MagneticButton";

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  service: "Full Stack Web Development",
  budget: "Full-Time Role / Internship",
  message: "",
  _gotcha: ""
};

const SERVICE_OPTIONS = [
  "Full Stack Web Development",
  "Python / Django Backend",
  "React.js Frontend",
  "REST API Integration",
  "Freelance Project",
  "Other"
];

const INQUIRY_OPTIONS = [
  "Full-Time Role / Internship",
  "Freelance / Contract",
  "Project Collaboration",
  "General Inquiry"
];

function FloatingInput({
  id,
  name,
  type = "text",
  label,
  value,
  onChange,
  required = false,
  error
}) {
  return (
    <div className="relative">
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder=" "
        aria-invalid={Boolean(error)}
        className={`peer w-full cursor-text rounded-xl border bg-white/[0.04] px-4 pb-2.5 pt-6 text-sm text-white outline-none transition-colors duration-200 focus:border-indigo-400 focus:bg-white/[0.06] focus:shadow-[0_0_0_3px_rgba(99,102,241,0.18)] ${
          error ? "border-rose-400/70" : "border-white/15"
        }`}
      />
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-4 top-2 text-[11px] font-medium tracking-wide text-white/50 transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:text-white/45 peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-indigo-300"
      >
        {label}
        {required ? " *" : ""}
      </label>
      {error && <p className="mt-1.5 text-xs text-rose-400">{error}</p>}
    </div>
  );
}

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
    if (!form.name.trim()) next.name = "Please enter your full name.";
    if (!form.email.trim()) {
      next.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = "Please share a brief message (at least 10 characters).";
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
            phone: form.phone.trim(),
            service: form.service,
            inquiryType: form.budget,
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
              phone: form.phone.trim(),
              service: form.service,
              inquiry_type: form.budget,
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
            phone: form.phone.trim() || "Not provided",
            service: form.service,
            inquiryType: form.budget,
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
    <section id="contact" className="relative z-10 scroll-mt-20 border-t border-white/10 px-5 py-32 sm:px-10">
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

          {/* RIGHT: Glassmorphism Contact Form */}
          <div className="glass-card rounded-3xl p-7 sm:p-10 lg:col-span-7">
            {status === "success" ? (
              <div className="flex min-h-[400px] flex-col items-center justify-center text-center">
                <CheckCircle2 className="h-12 w-12 text-indigo-400" />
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
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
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

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <FloatingInput
                    id="name"
                    name="name"
                    label="Full Name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    error={errors.name}
                  />
                  <FloatingInput
                    id="email"
                    name="email"
                    type="email"
                    label="Email Address"
                    required
                    value={form.email}
                    onChange={handleChange}
                    error={errors.email}
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                  <FloatingInput
                    id="phone"
                    name="phone"
                    type="tel"
                    label="Phone (Optional)"
                    value={form.phone}
                    onChange={handleChange}
                  />

                  <div className="relative">
                    <label
                      htmlFor="service"
                      className="pointer-events-none absolute left-4 top-2 z-10 text-[11px] font-medium tracking-wide text-white/50"
                    >
                      Area of Interest
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className="h-[54px] w-full appearance-none cursor-pointer rounded-xl border border-white/15 bg-zinc-950 px-4 pb-2 pt-6 pr-10 text-sm text-white outline-none transition-colors focus:border-indigo-400 focus:shadow-[0_0_0_3px_rgba(99,102,241,0.18)]"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-zinc-950 text-white">
                          {opt}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="relative">
                    <label
                      htmlFor="budget"
                      className="pointer-events-none absolute left-4 top-2 z-10 text-[11px] font-medium tracking-wide text-white/50"
                    >
                      Inquiry Type
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={form.budget}
                      onChange={handleChange}
                      className="h-[54px] w-full appearance-none cursor-pointer rounded-xl border border-white/15 bg-zinc-950 px-4 pb-2 pt-6 pr-10 text-sm text-white outline-none transition-colors focus:border-indigo-400 focus:shadow-[0_0_0_3px_rgba(99,102,241,0.18)]"
                    >
                      {INQUIRY_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-zinc-950 text-white">
                          {opt}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <div className="relative">
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder=" "
                    aria-invalid={Boolean(errors.message)}
                    className={`peer w-full cursor-text resize-y rounded-xl border bg-white/[0.04] px-4 pb-3 pt-6 text-sm text-white outline-none transition-colors duration-200 focus:border-indigo-400 focus:bg-white/[0.06] focus:shadow-[0_0_0_3px_rgba(99,102,241,0.18)] ${
                      errors.message ? "border-rose-400/70" : "border-white/15"
                    }`}
                  />
                  <label
                    htmlFor="message"
                    className="pointer-events-none absolute left-4 top-2 text-[11px] font-medium tracking-wide text-white/50 transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:text-white/45 peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-indigo-300"
                  >
                    Message *
                  </label>
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                  )}
                </div>

                {status === "error" && (
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs text-rose-300">
                    <span>{serverError}</span>
                    <a
                      href={`mailto:${AGENCY.email}?subject=${encodeURIComponent(
                        `Portfolio Inquiry (${form.service})`
                      )}&body=${encodeURIComponent(
                        `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n\n${form.message}`
                      )}`}
                      className="font-semibold text-white underline"
                    >
                      Open in Mail App
                    </a>
                  </div>
                )}

                <div className="pt-2">
                  <MagneticButton
                    type="submit"
                    disabled={status === "loading"}
                    className="gap-3 rounded-full bg-indigo-600 py-2.5 pl-7 pr-2.5 text-xs font-semibold text-white shadow-[0_0_35px_rgba(79,70,229,0.45)] hover:bg-indigo-500 disabled:opacity-60"
                  >
                    <span>
                      {status === "loading" ? "Sending Message..." : "Send Message"}
                    </span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-black transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </MagneticButton>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
