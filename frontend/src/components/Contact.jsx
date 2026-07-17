import { useState } from "react";

const SOCIALS = [
  {
    label: "GitHub",
    handle: "@bivashpandey",
    href: "#",
    color: "#F5F3EE",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    handle: "Bivash Pandey",
    href: "#",
    color: "#60A5FA",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "LeetCode",
    handle: "@bivashpandey",
    href: "#",
    color: "#FFA116",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
      </svg>
    ),
  },
  {
    label: "Email",
    handle: "bivash@email.com",
    href: "mailto:bivash@email.com",
    color: "#FF8A3D",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M2 7l10 7 10-7" />
      </svg>
    ),
  },
];

const INITIAL = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(INITIAL);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    // Replace this with your actual form submission (EmailJS / Formspree / backend)
    setTimeout(() => {
      setStatus("sent");
      setForm(INITIAL);
    }, 1600);
  };

  return (
    <section id="contact" className="bg-[#0E0F11] py-24 px-6 sm:px-10 relative overflow-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500&family=JetBrains+Mono:wght@400;500&display=swap');
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-body { font-family: 'Inter', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.18; }
          50% { opacity: 0.32; }
        }
        .glow { animation: pulseGlow 7s ease-in-out infinite; }

        .input-field {
          width: 100%;
          background: #13141A;
          border: 1px solid #2A2C30;
          border-radius: 10px;
          padding: 12px 16px;
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          color: #F5F3EE;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .input-field::placeholder { color: #4B4F58; }
        .input-field:focus {
          border-color: #FF8A3D88;
          box-shadow: 0 0 0 3px #FF8A3D18;
        }

        @keyframes checkIn {
          from { transform: scale(0.5) rotate(-20deg); opacity: 0; }
          to { transform: scale(1) rotate(0deg); opacity: 1; }
        }
        .check-in { animation: checkIn 0.4s cubic-bezier(.16,1,.3,1) both; }
      `}</style>

      {/* ambient glows */}
      <div className="glow pointer-events-none absolute top-[-5%] right-[-5%] w-[400px] h-[400px] rounded-full bg-[#FF8A3D] blur-[150px]" />
      <div className="glow pointer-events-none absolute bottom-[-5%] left-[-5%] w-[350px] h-[350px] rounded-full bg-[#60A5FA] blur-[140px]" />

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Header */}
        <div className="mb-16 text-center">
          <p className="font-mono text-xs text-[#8A8F98] mb-3">
            <span className="text-[#FF8A3D]">// </span>04. get in touch
          </p>
          <h2 className="font-display font-semibold text-[#F5F3EE] text-4xl sm:text-5xl tracking-tight mb-4">
            Let's{" "}
            <span className="relative inline-block">
              Work Together
              <span className="absolute left-0 -bottom-1 w-full h-[3px] bg-[#FF8A3D]" />
            </span>
          </h2>
          <p className="font-body text-[#8A8F98] text-base max-w-md mx-auto leading-relaxed">
            I'm open to freelance projects, full-time roles, and collaborations. Drop a message and I'll get back to you soon.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-10 items-start">

          {/* Left — social links + availability card */}
          <div className="space-y-4">

            {/* Availability card */}
            <div className="bg-[#13141A] border border-[#34D399]/30 rounded-2xl p-6 mb-2">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-2.5 h-2.5 rounded-full bg-[#34D399] animate-pulse" />
                <span className="font-mono text-xs text-[#34D399]">Available for opportunities</span>
              </div>
              <p className="font-body text-sm text-[#6B6F7A] leading-relaxed">
                Currently open to <span className="text-[#F5F3EE]">freelance work</span> and <span className="text-[#F5F3EE]">full-time positions</span>. Based in Nepal — open to remote.
              </p>
            </div>

            {/* Social links */}
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="group flex items-center justify-between px-5 py-4 rounded-xl border border-[#2A2C30] bg-[#13141A] hover:-translate-y-0.5 transition-all duration-300"
                style={{ "--c": s.color }}
              >
                <div className="flex items-center gap-4">
                  <span
                    className="w-10 h-10 rounded-lg flex items-center justify-center border border-[#2A2C30] group-hover:border-opacity-60 transition-colors"
                    style={{ color: s.color, background: s.color + "12" }}
                  >
                    {s.icon}
                  </span>
                  <div>
                    <p className="font-mono text-xs text-[#F5F3EE]">{s.label}</p>
                    <p className="font-mono text-[10px] text-[#8A8F98]">{s.handle}</p>
                  </div>
                </div>
                <svg
                  width="14" height="14" viewBox="0 0 14 14" fill="none"
                  className="text-[#2A2C30] group-hover:translate-x-1 group-hover:text-[#8A8F98] transition-all duration-300"
                >
                  <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            ))}
          </div>

          {/* Right — contact form */}
          <div className="bg-[#13141A] border border-[#2A2C30] rounded-2xl p-6 sm:p-8">
            <p className="font-mono text-[10px] text-[#8A8F98] mb-6">
              <span className="text-[#A78BFA]">function</span>{" "}
              <span className="text-[#82AAFF]">sendMessage</span>
              <span className="text-[#8A8F98]">()</span>{" "}
              <span className="text-[#2A2C30]">{"{"}</span>
            </p>

            {status === "sent" ? (
              <div className="flex flex-col items-center justify-center py-16 gap-4">
                <div className="check-in w-16 h-16 rounded-full bg-[#34D399]/15 border border-[#34D399]/40 flex items-center justify-center">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#34D399" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </div>
                <p className="font-display font-semibold text-[#F5F3EE] text-lg">Message sent!</p>
                <p className="font-body text-sm text-[#8A8F98] text-center">I'll get back to you within 24 hours.</p>
                <button
                  onClick={() => setStatus("idle")}
                  className="font-mono text-xs mt-2 text-[#FF8A3D] hover:underline"
                >
                  send another →
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-mono text-[10px] text-[#8A8F98] block mb-1.5">name</label>
                    <input
                      className="input-field"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Bivash Pandey"
                      required
                    />
                  </div>
                  <div>
                    <label className="font-mono text-[10px] text-[#8A8F98] block mb-1.5">email</label>
                    <input
                      className="input-field"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@email.com"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="font-mono text-[10px] text-[#8A8F98] block mb-1.5">subject</label>
                  <input
                    className="input-field"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Freelance project / Job opportunity / Collab"
                    required
                  />
                </div>

                <div>
                  <label className="font-mono text-[10px] text-[#8A8F98] block mb-1.5">message</label>
                  <textarea
                    className="input-field resize-none"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Hey Bivash, I'd love to work with you on..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full font-mono text-sm py-3.5 rounded-xl bg-[#FF8A3D] text-[#0E0F11] font-medium hover:bg-[#ffA060] active:scale-[0.98] transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {status === "sending" ? (
                    <>
                      <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                      </svg>
                      sending...
                    </>
                  ) : (
                    <>send message →</>
                  )}
                </button>
              </form>
            )}

            <p className="font-mono text-[10px] text-[#2A2C30] mt-5">{"}"}</p>
          </div>
        </div>

        {/* Footer strip */}
        <div className="mt-20 pt-8 border-t border-[#2A2C30] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-md bg-[#FF8A3D] text-[#0E0F11] font-display font-bold flex items-center justify-center text-xs">
              BP
            </span>
            <span className="font-mono text-xs text-[#8A8F98]">Bivash Pandey</span>
          </div>
          <p className="font-mono text-[10px] text-[#4B4F58]">
            © {new Date().getFullYear()} · Designed & built by Bivash Pandey
          </p>
          <a href="#" className="font-mono text-[10px] text-[#8A8F98] hover:text-[#FF8A3D] transition-colors">
            back to top ↑
          </a>
        </div>

      </div>
    </section>
  );
}