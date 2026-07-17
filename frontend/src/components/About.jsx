const FACTS = [
  { value: "400+", label: "DSA Problems Solved" },
  { value: "5+", label: "Projects Shipped" },
  { value: "2+", label: "Years of Coding" },
  { value: "∞", label: "Cups of Coffee" },
];

const TIMELINE = [
  {
    year: "2026 – Present",
    title: "MERN Stack Developer",
    sub: "Self-Employed",
    desc: "Building full-stack web apps — from REST APIs to polished React UIs. Focusing on clean architecture and real-world problem solving.",
    color: "#FF8A3D",
  },
  {
    year: "2025",
    title: "Dived Deep into DSA",
    sub: "LeetCode · GFG . Coding Ninja",
    desc: "Committed to solving 200+ problems in C++. Covered arrays, trees, graphs, DP, and advanced algorithms.",
    color: "#34D399",
  },
  {
    year: "2024",
    title: "Started Web Development",
    sub: "HTML · CSS · JavaScript",
    desc: "Picked up web dev, built first projects, fell in love with turning logic into visible, interactive interfaces.",
    color: "#60A5FA",
  },
  {
    year: "2023",
    title: "Started Programming",
    sub: "C++ Fundamentals",
    desc: "Wrote my first line of code. Learned the foundations — loops, functions, pointers — and never looked back.",
    color: "#A78BFA",
  },
];

const INTERESTS = [
  { emoji: "🧠", label: "Problem Solving" },
  { emoji: "🌐", label: "Open Source" },
  { emoji: "🎮", label: "Sporting" },
  { emoji: "📚", label: "Reading Tech Blogs" },
  { emoji: "🎵", label: "Music" },
  { emoji: "☕", label: "Coffee" },
];

export default function About() {
  return (
    <section id="about" className="bg-[#0E0F11] py-24 px-6 sm:px-10 relative overflow-hidden">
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
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .spin-slow { animation: spinSlow 18s linear infinite; }
      `}</style>

      {/* ambient glows */}
      <div className="glow pointer-events-none absolute top-[5%] left-[-5%] w-[400px] h-[400px] rounded-full bg-[#A78BFA] blur-[140px]" />
      <div className="glow pointer-events-none absolute bottom-[5%] right-[-5%] w-[350px] h-[350px] rounded-full bg-[#FF8A3D] blur-[130px]" />

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Header */}
        <div className="mb-16">
          <p className="font-mono text-xs text-[#8A8F98] mb-3">
            <span className="text-[#FF8A3D]">// </span>01. who I am
          </p>
          <h2 className="font-display font-semibold text-[#F5F3EE] text-4xl sm:text-5xl tracking-tight">
            About{" "}
            <span className="relative inline-block">
              Me
              <span className="absolute left-0 -bottom-1 w-full h-[3px] bg-[#FF8A3D]" />
            </span>
          </h2>
        </div>

        {/* Top grid — avatar + bio */}
        <div className="grid lg:grid-cols-[0.85fr_1.2fr] gap-12 items-center mb-20">

          {/* Avatar card */}
          <div className="relative flex flex-col items-center">
            {/* spinning ring */}
            <div className="relative w-52 h-52 sm:w-64 sm:h-64 mx-auto">
              <div className="spin-slow absolute inset-0 rounded-full border-2 border-dashed border-[#FF8A3D]/30" />
              <div className="absolute inset-3 rounded-full bg-gradient-to-br from-[#FF8A3D]/20 to-[#A78BFA]/20 border border-[#2A2C30]" />
              <div className="absolute inset-3 rounded-full overflow-hidden bg-[#1E1F25] flex items-center justify-center">
                {/* placeholder initials — swap with <img> when you have a photo */}
                <span className="font-display font-bold text-6xl text-[#F5F3EE]/10 select-none">BP</span>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-display font-bold text-5xl text-[#FF8A3D]">B</span>
                </div>
              </div>
              {/* available badge */}
              <div className="absolute bottom-3 right-3 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#0E0F11] border border-[#2A2C30] shadow-lg">
                <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] animate-pulse" />
                <span className="font-mono text-[9px] text-[#34D399]">open to work</span>
              </div>
            </div>

            {/* stat row */}
            <div className="grid grid-cols-2 gap-3 mt-8 w-full max-w-xs">
              {FACTS.map((f) => (
                <div key={f.label} className="flex flex-col items-center py-3 px-2 rounded-xl border border-[#2A2C30] bg-[#13141A]">
                  <span className="font-display font-semibold text-2xl text-[#FF8A3D]">{f.value}</span>
                  <span className="font-mono text-[9px] text-[#8A8F98] text-center mt-0.5 leading-tight">{f.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bio */}
          <div>
            <div className="bg-[#13141A] border border-[#2A2C30] rounded-2xl p-6 sm:p-8 mb-6">
              <p className="font-mono text-[10px] text-[#8A8F98] mb-4">
                <span className="text-[#A78BFA]">const</span>{" "}
                <span className="text-[#82AAFF]">bivash</span>{" "}
                <span className="text-[#8A8F98]">=</span>{" "}
                <span className="text-[#C3E88D]">"developer"</span>;
              </p>
              <p className="font-body text-[#8A8F98] text-base leading-relaxed mb-4">
                Hey! I'm <span className="text-[#F5F3EE] font-medium">Bivash Pandey</span>, a passionate
                full-stack developer and problem solver based in India. I love the process of
                breaking down complex problems — whether it's a DSA challenge on LeetCode or designing
                a scalable backend system.
              </p>
              <p className="font-body text-[#8A8F98] text-base leading-relaxed mb-4">
                I work with the <span className="text-[#34D399]">MERN stack</span> to build web
                applications that are fast, clean, and user-friendly. On the side, I sharpen my
                algorithmic thinking through daily practice in{" "}
                <span className="text-[#FF8A3D]">C++</span>, solving problems across arrays,
                graphs, trees, and dynamic programming.
              </p>
              <p className="font-body text-[#8A8F98] text-base leading-relaxed">
                My goal is to keep growing as an engineer — writing better code every day,
                contributing to open source, and eventually building products that people love.
              </p>
            </div>

            {/* interests */}
            <div>
              <p className="font-mono text-[10px] text-[#8A8F98] mb-3">// outside the terminal</p>
              <div className="flex flex-wrap gap-2">
                {INTERESTS.map((item) => (
                  <span
                    key={item.label}
                    className="flex items-center gap-1.5 font-mono text-[11px] px-3 py-1.5 rounded-full border border-[#2A2C30] bg-[#13141A] text-[#8A8F98] hover:text-[#F5F3EE] hover:border-[#FF8A3D]/40 transition-all cursor-default"
                  >
                    {item.emoji} {item.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div>
          <div className="flex items-center gap-3 mb-10">
            <p className="font-mono text-[10px] text-[#8A8F98]">
              <span className="text-[#FF8A3D]">// </span>my journey
            </p>
            <div className="flex-1 h-px bg-[#1E1F25]" />
          </div>

          <div className="relative pl-6 sm:pl-10">
            {/* vertical line */}
            <div className="absolute left-0 top-2 bottom-2 w-px bg-gradient-to-b from-[#FF8A3D] via-[#A78BFA] to-[#2A2C30]" />

            <div className="space-y-10">
              {TIMELINE.map((item, i) => (
                <div key={i} className="relative group">
                  {/* dot */}
                  <div
                    className="absolute -left-6 sm:-left-10 top-1.5 w-3 h-3 rounded-full border-2 border-[#0E0F11] transition-transform duration-300 group-hover:scale-125"
                    style={{ background: item.color }}
                  />

                  <div className="bg-[#13141A] border border-[#2A2C30] rounded-xl p-5 sm:p-6 hover:-translate-y-0.5 transition-all duration-300 group-hover:border-opacity-60"
                    style={{ "--c": item.color }}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <div>
                        <h4 className="font-display font-semibold text-[#F5F3EE] text-base sm:text-lg">
                          {item.title}
                        </h4>
                        <p className="font-mono text-[10px] mt-0.5" style={{ color: item.color }}>
                          {item.sub}
                        </p>
                      </div>
                      <span
                        className="font-mono text-[10px] px-2.5 py-1 rounded-full border shrink-0"
                        style={{ color: item.color, borderColor: item.color + "44", background: item.color + "12" }}
                      >
                        {item.year}
                      </span>
                    </div>
                    <p className="font-body text-sm text-[#6B6F7A] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}