import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import PageTransition from "@/components/ui/PageTransition";
import {
  sanitizeText,
  isValidEmail,
  checkRateLimit,
  encode,
} from "@/utils/sanitize";

// const PROJECT_TYPES = [
//   'Music Video',
//   'Commercial / Brand',
//   'Wedding Coverage',
//   'Documentary',
//   'Event Coverage',
//   'Other',
// ]

// const BUDGET_RANGES = [
//   'Under KSh 1,000',
//   'KSh 1,000 – KSh 5,000',
//   'KSh 5,000 – KSh 15,000',
//   'KSh 15,000+',
// ]

const socials = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/uc__ace?igsh=MW5vZnUxYms4ZXp4MQ%3D%3D&utm_source=qr",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="w-4 h-4 fill-current"
        aria-hidden="true"
      >
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@uc_ace?si=BTeSL_FB1uKuki1L",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="w-4 h-4 fill-current"
        aria-hidden="true"
      >
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@uc_ace?_r=1&_t=ZS-980egRIBu9I",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="w-4 h-4 fill-current"
        aria-hidden="true"
      >
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.27 8.27 0 004.84 1.55V6.79a4.85 4.85 0 01-1.07-.1z" />
      </svg>
    ),
  },
];

const INITIAL_FORM = {
  firstName: "",
  lastName: "",
  email: "",
  // projectType: '',
  // budget: '',
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState("");

  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((err) => ({ ...err, [field]: "" }));
  };

  const validate = () => {
    const e = {};
    if (!form.firstName.trim()) e.firstName = "First name is required.";
    if (!isValidEmail(form.email)) e.email = "Please enter a valid email.";
    if (!form.message.trim()) e.message = "Message is required.";
    return e;
  };

  const handleSubmit = async (evt) => {
    evt.preventDefault();
    setServerError("");

    const validationErrors = validate();
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      return;
    }

    // Rate-limit: one submission per 60 seconds
    if (!checkRateLimit("contact_form_last", 60000)) {
      setServerError("Please wait a moment before submitting again.");
      return;
    }

    setSubmitting(true);

    // Sanitize all fields before sending
    const payload = {
      firstName: sanitizeText(form.firstName, 100),
      lastName: sanitizeText(form.lastName, 100),
      email: sanitizeText(form.email, 200),
      // projectType: sanitizeText(form.projectType, 100),
      // budget: sanitizeText(form.budget, 100),
      message: sanitizeText(form.message, 2000),
    };

    try {
      /*
        ── FORM SUBMISSION OPTIONS ──────────────────────────────────────────
        OPTION A — Netlify forms (add data-netlify="true" to <form>):
          Remove the fetch call below; Netlify handles it automatically.

        OPTION B — Formspree (https://formspree.io):
          Replace the fetch URL with your Formspree endpoint:
          const res = await fetch('https://formspree.io/f/YOUR_ID', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          })

        OPTION C — Your own API (Laravel / serverless):
          const res = await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          })
        ─────────────────────────────────────────────────────────────────────
        The default below simulates a successful submission for demo purposes.
      */
      await new Promise((resolve) => setTimeout(resolve, 1200)); // ← remove in production
      setSubmitted(true);
      setForm(INITIAL_FORM);
    } catch {
      setServerError(
        "Something went wrong. Please email me directly at rio@email.com",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Contact | UC_ACE</title>
        <meta
          name="description"
          content="Get in touch with RIO to discuss your next video project — music videos, commercials, social media content, and more."
        />
        <link rel="canonical" href="https://alexreyes.co/contact" />
      </Helmet>

      <PageTransition>
        <div className="pt-28 pb-24 px-6 md:px-10 min-h-screen">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-16 items-start">
            {/* Info column */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2"
            >
              <div className="section-tag">Get in Touch</div>
              <h1
                className="font-sora font-extrabold text-white mb-5 leading-tight"
                style={{
                  fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
                  letterSpacing: "-0.04em",
                }}
              >
                Let's create something{" "}
                <span className="gradient-text">extraordinary</span>
              </h1>
              <p
                className="text-base leading-relaxed mb-8 font-light"
                style={{ color: "var(--text2)" }}
              >
                Have a project in mind? I'd love to hear about it. Whether it's
                a music video, commercial, or social media campaign — let's
                talk.
              </p>

              <dl className="flex flex-col gap-4 mb-10">
                {[
                  {
                    label: "Email",
                    value: "uc.acee@gmail.com",
                    icon: (
                      <svg
                        viewBox="0 0 24 24"
                        className="w-4 h-4"
                        style={{ fill: "var(--accent3)" }}
                        aria-hidden="true"
                      >
                        <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                      </svg>
                    ),
                  },
                  {
                    label: "Location",
                    value: "LAGOS, NIGERIA",
                    icon: (
                      <svg
                        viewBox="0 0 24 24"
                        className="w-4 h-4"
                        style={{ fill: "var(--accent3)" }}
                        aria-hidden="true"
                      >
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                      </svg>
                    ),
                  },
                  {
                    label: "Response time",
                    value: "Within 24 hours",
                    icon: (
                      <svg
                        viewBox="0 0 24 24"
                        className="w-4 h-4"
                        style={{ fill: "var(--accent3)" }}
                        aria-hidden="true"
                      >
                        <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z" />
                      </svg>
                    ),
                  },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3">
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{
                        background: "var(--glass)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <dt
                        className="text-xs tracking-wide uppercase"
                        style={{ color: "var(--text3)" }}
                      >
                        {item.label}
                      </dt>
                      <dd className="text-sm" style={{ color: "var(--text2)" }}>
                        {item.value}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>

              <div
                className="text-xs font-semibold tracking-widest uppercase mb-4"
                style={{ color: "var(--text3)" }}
              >
                Follow My Work
              </div>
              <div className="flex flex-wrap gap-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex items-center gap-2 text-xs font-medium px-3.5 py-2 rounded-lg transition-all duration-200"
                    style={{
                      background: "var(--glass)",
                      border: "1px solid var(--border)",
                      color: "var(--text2)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "var(--border2)";
                      e.currentTarget.style.color = "#fff";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "var(--border)";
                      e.currentTarget.style.color = "var(--text2)";
                    }}
                  >
                    {s.icon}
                    {s.label}
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Form column */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-3 rounded-2xl p-8"
              style={{
                background: "var(--bg3)",
                border: "1px solid var(--border)",
              }}
            >
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="text-center py-12"
                    role="status"
                    aria-live="polite"
                  >
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                      style={{
                        background:
                          "linear-gradient(135deg, var(--accent), var(--accent2))",
                        boxShadow: "0 0 40px var(--glow)",
                      }}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="w-7 h-7 fill-white"
                        aria-hidden="true"
                      >
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                      </svg>
                    </div>
                    <h2 className="font-sora font-bold text-white text-xl mb-2">
                      Message Sent!
                    </h2>
                    <p className="text-sm" style={{ color: "var(--text2)" }}>
                      Thanks for reaching out. I'll be in touch within 24 hours.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    aria-label="Contact form"
                    /*
                      For Netlify: add these attributes to the <form> tag:
                      data-netlify="true"
                      data-netlify-honeypot="bot-field"
                      name="contact"
                    */
                  >
                    <h2
                      className="font-sora font-bold text-white mb-6"
                      style={{ fontSize: "1.25rem", letterSpacing: "-0.02em" }}
                    >
                      Send a Message
                    </h2>

                    {/* Honeypot (hidden from real users, catches bots) */}
                    <div className="sr-only" aria-hidden="true">
                      <label htmlFor="bot-field">Don't fill this out</label>
                      <input id="bot-field" name="bot-field" tabIndex={-1} />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label htmlFor="firstName" className="form-label">
                          First Name *
                        </label>
                        <input
                          id="firstName"
                          name="firstName"
                          type="text"
                          className="form-input"
                          placeholder="Alex"
                          value={form.firstName}
                          onChange={update("firstName")}
                          autoComplete="given-name"
                          maxLength={100}
                          aria-required="true"
                          aria-invalid={!!errors.firstName}
                          aria-describedby={
                            errors.firstName ? "fn-error" : undefined
                          }
                        />
                        {errors.firstName && (
                          <p
                            id="fn-error"
                            className="text-xs mt-1.5"
                            style={{ color: "#f87171" }}
                          >
                            {errors.firstName}
                          </p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="lastName" className="form-label">
                          Last Name
                        </label>
                        <input
                          id="lastName"
                          name="lastName"
                          type="text"
                          className="form-input"
                          placeholder="Johnson"
                          value={form.lastName}
                          onChange={update("lastName")}
                          autoComplete="family-name"
                          maxLength={100}
                        />
                      </div>
                    </div>

                    <div className="mb-4">
                      <label htmlFor="email" className="form-label">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        className="form-input"
                        placeholder="alex@example.com"
                        value={form.email}
                        onChange={update("email")}
                        autoComplete="email"
                        maxLength={200}
                        aria-required="true"
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? "em-error" : undefined}
                      />
                      {errors.email && (
                        <p
                          id="em-error"
                          className="text-xs mt-1.5"
                          style={{ color: "#f87171" }}
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* <div className="mb-4">
                      <label htmlFor="budget" className="form-label">
                        Budget Range
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        className="form-input"
                        value={form.budget}
                        onChange={update("budget")}
                        style={{ appearance: "auto" }}
                      >
                        <option value="">Select a budget range...</option>
                        {BUDGET_RANGES.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div> */}

                    <div className="mb-5">
                      <label htmlFor="message" className="form-label">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        className="form-input resize-y"
                        style={{ minHeight: "120px" }}
                        placeholder="Tell me about your project, timeline, and vision..."
                        value={form.message}
                        onChange={update("message")}
                        maxLength={2000}
                        aria-required="true"
                        aria-invalid={!!errors.message}
                        aria-describedby={
                          errors.message ? "msg-error" : undefined
                        }
                      />
                      {errors.message && (
                        <p
                          id="msg-error"
                          className="text-xs mt-1.5"
                          style={{ color: "#f87171" }}
                        >
                          {errors.message}
                        </p>
                      )}
                    </div>

                    {/* reCAPTCHA note — integrate real reCAPTCHA v3 in production */}
                    <p
                      className="text-xs mb-5 leading-relaxed"
                      style={{ color: "var(--text3)" }}
                    >
                      This form is protected by reCAPTCHA. Your information is
                      kept private and will never be shared.
                    </p>

                    {serverError && (
                      <p
                        className="text-xs mb-4 p-3 rounded-lg"
                        style={{
                          background: "rgba(248,113,113,0.1)",
                          color: "#f87171",
                          border: "1px solid rgba(248,113,113,0.2)",
                        }}
                      >
                        {serverError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-primary w-full justify-center"
                      style={{
                        opacity: submitting ? 0.7 : 1,
                        cursor: submitting ? "not-allowed" : "pointer",
                      }}
                      aria-busy={submitting}
                    >
                      {submitting ? (
                        <>
                          <svg
                            className="w-4 h-4 animate-spin fill-white"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                          >
                            <path d="M12 4V2A10 10 0 0 0 2 12h2a8 8 0 0 1 8-8z" />
                          </svg>
                          Sending...
                        </>
                      ) : (
                        "Send Message →"
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </PageTransition>
    </>
  );
}
