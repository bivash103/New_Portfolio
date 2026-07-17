const CATEGORIES = [
  {
    id: "languages",
    label: "Languages",
    comment: "// what I write in",
    color: "#FF8A3D",
    skills: [
      { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
      { name: "C++", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" },
      { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
      { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
    ],
  },
  {
    id: "frameworks",
    label: "Frameworks & Libraries",
    comment: "// what I build with",
    color: "#34D399",
    skills: [
      { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
      { name: "Express", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg", invert: true },
      { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
      { name: "Tailwind", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
    ],
  },
  {
    id: "tools",
    label: "Tools & Platforms",
    comment: "// what I work with",
    color: "#60A5FA",
    skills: [
      { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
      { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg", invert: true },
      { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
      { name: "Postman", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg" },
      { name: "MongoDB Compass", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
      // Added Docker and Redis here:
      { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
      { name: "Redis", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg" },
    ],
  },
];

const DSA_TOPICS = [
  { label: "Arrays & Strings", level: 90 },
  { label: "Linked Lists", level: 85 },
  { label: "Stacks & Queues", level: 85 },
  { label: "Trees & BST", level: 80 },
  { label: "Graphs & BFS/DFS", level: 75 },
  { label: "Dynamic Programming", level: 70 },
  { label: "Sorting & Searching", level: 88 },
  { label: "Recursion & Backtracking", level: 78 },
];

const PLATFORMS = [
  { name: "LeetCode", count: "400+ solved", color: "#FFA116" },
  { name: "GFG", count: "Active", color: "#1F8ACB" },
  { name: "Coding Ninja", count: "5⭐", color: "#2EC866" },
];

function SkillCard({ skill, accentColor }) {
  return (
    <div
      className="group relative flex flex-col items-center gap-3 p-4 rounded-xl border border-[#2A2C30] bg-[#13141A] hover:border-opacity-60 transition-all duration-300 hover:-translate-y-1 cursor-default"
      style={{ "--accent": accentColor }}
    >
      <style>{`
        .skill-card-glow:hover {
          border-color: var(--accent) !important;
          box-shadow: 0 0 24px 0 color-mix(in srgb, var(--accent) 25%, transparent);
        }
      `}</style>
      <div
        className="skill-card-glow w-full h-full absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ boxShadow: `0 0 24px 0 ${accentColor}22`, borderColor: accentColor }}
      />
      <img
        src={skill.icon}
        alt={skill.name}
        className={`w-10 h-10 object-contain relative z-10 transition-transform duration-300 group-hover:scale-110 ${skill.invert ? "filter invert opacity-80" : ""}`}
      />
      <span className="font-mono text-[11px] text-[#8A8F98] group-hover:text-[#F5F3EE] transition-colors relative z-10 text-center leading-tight">
        {skill.name}
      </span>
    </div>
  );
}

function DSABar({ label, level, index }) {
  return (
    <div className="group">
      <div className="flex justify-between items-center mb-1.5">
        <span className="font-mono text-xs text-[#8A8F98] group-hover:text-[#F5F3EE] transition-colors">{label}</span>
        <span className="font-mono text-[10px] text-[#FF8A3D]">{level}%</span>
      </div>
      <div className="h-1.5 w-full bg-[#1E1F25] rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000"
          style={{
            width: `${level}%`,
            background: `linear-gradient(90deg, #FF8A3D, #FFBD2E)`,
            animationDelay: `${index * 80}ms`,
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="bg-[#0E0F11] py-24 px-6 sm:px-10 relative overflow-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500&family=JetBrains+Mono:wght@400;500&display=swap');
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-body { font-family: 'Inter', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.18; }
          50% { opacity: 0.32; }
        }
        .glow { animation: pulseGlow 6s ease-in-out infinite; }
      `}</style>

      <div className="glow pointer-events-none absolute top-[10%] right-[-5%] w-[350px] h-[350px] rounded-full bg-[#34D399] blur-[130px]" />
      <div className="glow pointer-events-none absolute bottom-[5%] left-[-5%] w-[300px] h-[300px] rounded-full bg-[#60A5FA] blur-[120px]" />

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Header */}
        <div className="mb-16">
          <p className="font-mono text-xs text-[#8A8F98] mb-3">
            <span className="text-[#FF8A3D]">// </span>
            03. my toolkit
          </p>
          <h2 className="font-display font-semibold text-[#F5F3EE] text-4xl sm:text-5xl tracking-tight">
            Skills &{" "}
            <span className="relative inline-block">
              Expertise
              <span className="absolute left-0 -bottom-1 w-full h-[3px] bg-[#FF8A3D]" />
            </span>
          </h2>
        </div>

        {/* Skill categories */}
        <div className="space-y-12 mb-20">
          {CATEGORIES.map((cat) => (
            <div key={cat.id}>
              <div className="flex items-center gap-3 mb-5">
                <span className="font-mono text-[10px] px-2.5 py-1 rounded-full border"
                  style={{ color: cat.color, borderColor: cat.color + "44", background: cat.color + "12" }}>
                  {cat.label}
                </span>
                <span className="font-mono text-[10px] text-[#2A2C30]">{cat.comment}</span>
                <div className="flex-1 h-px bg-[#1E1F25]" />
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
                {cat.skills.map((skill) => (
                  <SkillCard key={skill.name} skill={skill} accentColor={cat.color} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* DSA section */}
        <div className="grid lg:grid-cols-[1fr_1fr] gap-10 items-start">

          {/* Left — bars */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="font-mono text-[10px] px-2.5 py-1 rounded-full border"
                style={{ color: "#FF8A3D", borderColor: "#FF8A3D44", background: "#FF8A3D12" }}>
                DSA & Problem Solving
              </span>
              <div className="flex-1 h-px bg-[#1E1F25]" />
            </div>
            <p className="font-mono text-[10px] text-[#8A8F98] mb-6">// proficiency by topic</p>
            <div className="space-y-4">
              {DSA_TOPICS.map((topic, i) => (
                <DSABar key={topic.label} label={topic.label} level={topic.level} index={i} />
              ))}
            </div>
          </div>

          {/* Right — platform cards + stats */}
          <div className="space-y-6">
            <p className="font-mono text-[10px] text-[#8A8F98]">// where I practice</p>

            {PLATFORMS.map((p) => (
              <div
                key={p.name}
                className="group flex items-center justify-between px-5 py-4 rounded-xl border border-[#2A2C30] bg-[#13141A] hover:-translate-y-0.5 transition-all duration-300 cursor-default"
                style={{ "--c": p.color }}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="w-2 h-8 rounded-full"
                    style={{ background: p.color }}
                  />
                  <span className="font-mono text-sm text-[#F5F3EE]">{p.name}</span>
                </div>
                <span className="font-mono text-xs" style={{ color: p.color }}>{p.count}</span>
              </div>
            ))}

            {/* mini stat row */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              {[
                { value: "400+", label: "Problems\nSolved" },
                { value: "C++", label: "Primary\nLanguage" },
                { value: "Daily", label: "Practice\nHabit" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="flex flex-col items-center justify-center text-center p-4 rounded-xl border border-[#2A2C30] bg-[#13141A]"
                >
                  <span className="font-display font-semibold text-xl text-[#FF8A3D]">{s.value}</span>
                  <span className="font-mono text-[9px] text-[#8A8F98] mt-1 whitespace-pre-line leading-tight">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}