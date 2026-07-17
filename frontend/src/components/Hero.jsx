import { useEffect, useState } from "react";

const ROLES = [
  "MERN Stack Developer",
  "DSA & Problem Solver",
  "Backend Engineer",
  "Open Source Contributor",
];

function useTypewriter(words, typingSpeed = 75, deletingSpeed = 40, pause = 1400) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState("typing");

  useEffect(() => {
    const current = words[wordIndex];
    let timeout;
    if (phase === "typing") {
      if (text.length < current.length) {
        timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), typingSpeed);
      } else {
        timeout = setTimeout(() => setPhase("pausing"), pause);
      }
    } else if (phase === "pausing") {
      timeout = setTimeout(() => setPhase("deleting"), 200);
    } else if (phase === "deleting") {
      if (text.length > 0) {
        timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), deletingSpeed);
      } else {
        setWordIndex((i) => (i + 1) % words.length);
        setPhase("typing");
      }
    }
    return () => clearTimeout(timeout);
  }, [text, phase, wordIndex, words, typingSpeed, deletingSpeed, pause]);

  return text;
}

const GithubIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const LeetCodeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
  </svg>
);

export default function HeroSection() {
  const typed = useTypewriter(ROLES);
  const [time, setTime] = useState(new Date());
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const clock = setInterval(() => setTime(new Date()), 1000);
    const t = setTimeout(() => setMounted(true), 50);
    return () => { clearInterval(clock); clearTimeout(t); };
  }, []);

  const timeString = time.toLocaleTimeString("en-US", {
    hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false,
  });

  const navLinks = [
    { label: "about", href: "about" },
    { label: "skills", href: "skills" },
    { label: "projects", href: "projects" },
    { label: "contact", href: "contact" },
  ];

  const socials = [
    { label: "GitHub", href: "https://github.com/bivashpandey", icon: <GithubIcon /> },
    { label: "LinkedIn", href: "https://linkedin.com/in/bivashpandey", icon: <LinkedInIcon /> },
    { label: "LeetCode", href: "https://leetcode.com/bivashpandey", icon: <LeetCodeIcon /> },
  ];

  return (
    <div className="w-full min-h-screen bg-[#0E0F11] text-[#F5F3EE] flex flex-col relative overflow-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500&family=JetBrains+Mono:wght@400;500&display=swap');
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-body   { font-family: 'Inter', sans-serif; }
        .font-mono   { font-family: 'JetBrains Mono', monospace; }

        @keyframes blink { 0%,49%{opacity:1} 50%,100%{opacity:0} }
        .cursor-blink { animation: blink 0.9s step-end infinite; }

        @keyframes floatY {
          0%,100% { transform: translateY(0px) rotate(-1.5deg); }
          50%      { transform: translateY(-14px) rotate(-0.5deg); }
        }
        .float-card { animation: floatY 6s ease-in-out infinite; }

        @keyframes pulseGlow {
          0%,100% { opacity:0.35; transform:scale(1); }
          50%      { opacity:0.55; transform:scale(1.08); }
        }
        .glow { animation: pulseGlow 5s ease-in-out infinite; }

        @keyframes riseIn {
          from { opacity:0; transform:translateY(18px); }
          to   { opacity:1; transform:translateY(0); }
        }
        .rise-1 { animation: riseIn 0.7s cubic-bezier(.16,1,.3,1) 0.05s both; }
        .rise-2 { animation: riseIn 0.7s cubic-bezier(.16,1,.3,1) 0.18s both; }
        .rise-3 { animation: riseIn 0.7s cubic-bezier(.16,1,.3,1) 0.30s both; }
        .rise-4 { animation: riseIn 0.7s cubic-bezier(.16,1,.3,1) 0.42s both; }
        .rise-5 { animation: riseIn 0.7s cubic-bezier(.16,1,.3,1) 0.54s both; }

        .bg-grid {
          background-image:
            linear-gradient(to right, #1A1B1E 1px, transparent 1px),
            linear-gradient(to bottom, #1A1B1E 1px, transparent 1px);
          background-size: 40px 40px;
          mask-image: radial-gradient(ellipse 80% 60% at 50% 30%, #000 40%, transparent 100%);
        }
      `}</style>

      {/* ambient glows */}
      <div className="glow pointer-events-none absolute top-[-10%] right-[-10%] w-[480px] h-[480px] rounded-full bg-[#FF8A3D] blur-[140px] opacity-40" />
      <div className="glow pointer-events-none absolute bottom-[-15%] left-[-10%] w-[420px] h-[420px] rounded-full bg-[#3D5AFE] blur-[150px] opacity-20" />

      {/* ── Navbar ── */}
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 sm:px-10 py-5 border-b border-[#2A2C30]/80 backdrop-blur-sm bg-[#0E0F11]/90">
        <a href="#" className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-md bg-[#FF8A3D] text-[#0E0F11] font-display font-bold flex items-center justify-center text-sm">BP</span>
          <span className="font-mono text-sm text-[#F5F3EE] tracking-wide">bivash.dev</span>
        </a>

        <nav className="hidden md:flex items-center gap-8 font-mono text-xs text-[#8A8F98]">
          {navLinks.map((l) => (
            <a key={l.label} href={l.href} className="hover:text-[#F5F3EE] transition-colors">{l.label}</a>
          ))}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs px-4 py-2 border border-[#FF8A3D] text-[#FF8A3D] rounded hover:bg-[#FF8A3D] hover:text-[#0E0F11] transition-colors"
          >
            resume ↗
          </a>
        </nav>

        <button onClick={() => setMenuOpen(v => !v)} className="md:hidden flex flex-col gap-1.5 p-2" aria-label="Toggle menu">
          {menuOpen
            ? <span className="font-mono text-lg text-[#F5F3EE] leading-none">✕</span>
            : (<><span className="w-6 h-[1.5px] bg-[#F5F3EE]" /><span className="w-6 h-[1.5px] bg-[#F5F3EE]" /></>)
          }
        </button>
      </header>

      {/* mobile menu */}
      {menuOpen && (
        <div className="fixed top-[73px] left-0 right-0 z-50 md:hidden flex flex-col px-6 py-4 border-b border-[#2A2C30] bg-[#101113] font-mono text-sm text-[#8A8F98]">
          {navLinks.map((l) => (
            <a key={l.label} href={l.href} onClick={() => setMenuOpen(false)}
              className="py-3 border-b border-[#1A1B1E] last:border-0 hover:text-[#F5F3EE] transition-colors">
              {l.label}
            </a>
          ))}
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer"
            className="mt-3 py-2.5 px-4 border border-[#FF8A3D] text-[#FF8A3D] rounded text-center hover:bg-[#FF8A3D] hover:text-[#0E0F11] transition-colors">
            resume ↗
          </a>
        </div>
      )}

      {/* ── Hero ── */}
      <main className="relative z-10 flex-1 bg-grid pt-[73px]">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 pt-20 pb-16 sm:pt-28 sm:pb-24 grid lg:grid-cols-[1.3fr_0.9fr] gap-14 items-center">
          <div>
            {mounted && (
              <p className="rise-1 font-mono text-xs sm:text-sm text-[#FF8A3D] mb-6 flex items-center gap-2">
                <span className="text-[#8A8F98]">// </span>
                solving problems, then shipping them as products
              </p>
            )}

            {mounted && (
              <h1 className="rise-2 font-display font-semibold leading-[1.05] tracking-tight text-[40px] sm:text-[56px] lg:text-[66px] mb-8">
                Hi, I'm Bivash —<br />
                I turn logic into<br />
                <span className="relative inline-block">
                  working software.
                  <span className="absolute left-0 -bottom-1 sm:-bottom-2 w-full h-[3px] bg-[#FF8A3D]" />
                </span>
              </h1>
            )}

            {mounted && (
              <div className="rise-3 mb-10">
                <p className="font-body text-base sm:text-lg text-[#8A8F98] max-w-md leading-relaxed mb-3">
                  <span className="text-[#F5F3EE]">Bivash Pandey</span> — I solve data structures
                  and algorithms problems daily, and build full-stack products with the MERN stack.
                </p>
                <p className="font-mono text-base sm:text-lg text-[#FF8A3D] h-7">
                  {typed}<span className="cursor-blink">|</span>
                </p>
              </div>
            )}

            {/* CTA buttons */}
            {mounted && (
              <div className="rise-4 flex flex-wrap gap-3">
                <a
                  href="projects"
                  className="font-mono text-sm px-6 py-3 bg-[#FF8A3D] text-[#0E0F11] rounded font-medium hover:bg-[#ffA060] transition-all hover:-translate-y-0.5 shadow-lg shadow-[#FF8A3D]/20"
                >
                  view projects →
                </a>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-sm px-6 py-3 border border-[#F5F3EE]/20 text-[#F5F3EE] rounded hover:border-[#FF8A3D] hover:text-[#FF8A3D] transition-all hover:-translate-y-0.5 flex items-center gap-2"
                >
                  resume ↗
                </a>
                <a
                  href="contact"
                  className="font-mono text-sm px-6 py-3 border border-[#2A2C30] text-[#8A8F98] rounded hover:border-[#8A8F98] hover:text-[#F5F3EE] transition-all hover:-translate-y-0.5"
                >
                  hire me
                </a>
              </div>
            )}

            {/* Social links */}
            {mounted && (
              <div className="rise-5 flex items-center gap-4 mt-8">
                {socials.map((s, i) => (
                  <span key={s.label} className="flex items-center gap-4">
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 font-mono text-xs text-[#8A8F98] hover:text-[#FF8A3D] transition-colors group"
                    >
                      <span className="group-hover:scale-110 transition-transform">{s.icon}</span>
                      {s.label}
                    </a>
                    {i < socials.length - 1 && <span className="text-[#2A2C30]">/</span>}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Floating code card */}
          {mounted && (
            <div className="rise-3 float-card hidden lg:block">
              <div className="bg-[#15161A] border border-[#2A2C30] rounded-xl shadow-2xl overflow-hidden">
                <div className="flex items-center gap-1.5 px-4 py-3 border-b border-[#2A2C30] bg-[#101113]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                  <span className="font-mono text-[10px] text-[#8A8F98] ml-2">bivash.ts</span>
                </div>
                <pre className="font-mono text-[12.5px] leading-relaxed p-5 text-[#B8BBC2] overflow-x-auto">
<span className="text-[#8A8F98]">{'// what I bring to a team'}</span>{'\n'}
<span className="text-[#C792EA]">const</span> <span className="text-[#82AAFF]">bivash</span> = {'{'}{'\n'}
{'  '}stack: [<span className="text-[#C3E88D]">'React'</span>, <span className="text-[#C3E88D]">'Node'</span>, <span className="text-[#C3E88D]">'Express'</span>, <span className="text-[#C3E88D]">'MongoDB'</span>],{'\n'}
{'  '}strength: <span className="text-[#C3E88D]">'DSA & problem solving'</span>,{'\n'}
{'  '}focus: <span className="text-[#C3E88D]">'clean, scalable code'</span>,{'\n'}
{'  '}available: <span className="text-[#FF8A3D]">true</span>,{'\n'}
{'}'};
                </pre>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* status bar */}
      <footer className="relative z-10 border-t border-[#2A2C30] bg-[#0E0F11]">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 py-3 flex items-center justify-between font-mono text-[11px] text-[#8A8F98] overflow-x-auto whitespace-nowrap">
          <div className="flex items-center gap-4 sm:gap-6">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] animate-pulse" />
              open to opportunities
            </span>
            <span className="hidden sm:inline">UTF-8</span>
            <span className="hidden sm:inline">JavaScript · MERN</span>
          </div>
          <div className="flex items-center gap-4 sm:gap-6">
            <span className="hidden sm:inline">Ln 12, Col 4</span>
            <span>{timeString}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}