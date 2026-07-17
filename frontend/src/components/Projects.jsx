import { useState } from "react";

const FEATURED = [
  {
    id: 1,
    title: "InterviewStories",
    tagline: "Share experiences. Get your roadmap.",
    description:
      "A community platform where users share real interview experiences from top companies. AI analyzes your profile and generates a personalized preparation roadmap — topics, timelines, resources.",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&q=80",
    tech: ["React", "Node.js", "Express", "MongoDB", "OpenAI API"],
    live: "https://interview-r3kn.vercel.app",
    repo: "https://github.com/bivash103/Interview",
    badge: "AI Powered",
    badgeColor: "#A78BFA",
  },
  {
    id: 2,
    title: "FreshCart - Grocery Delivery",
    tagline: "Smart grocery shopping, delivered instantly.",
    description:
      "A complete e-commerce grocery experience featuring real-time inventory updates, persistent shopping cart, Stripe payment gateway integration, and a dedicated delivery agent dispatch dashboard.",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80",
    tech: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Stripe API"],
    live: "https://grocery-cxtl.vercel.app",
    repo: "https://github.com/bivash103/Grocery",
    badge: "E-Commerce",
    badgeColor: "#6EE7B7",
  },
  {
    id: 3,
    title: "Car Rental Platform",
    tagline: "Browse, book, and hit the road.",
    description:
      "A full-stack car rental web app with user auth, car listing management, booking system with date pickers, and an admin dashboard for fleet management.",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80",
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    live: "https://car-rental-chi-one.vercel.app/",
    repo: "https://github.com/bivash103/CarRental-fullStack",
    badge: "Full Stack",
    badgeColor: "#34D399",
  },
];

const MINI = [
  {
    id: 4,
    title: "Dev Portfolio",
    description: "The portfolio you're looking at — built with React, Tailwind, and a lot of care.",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&q=80",
    tech: ["React", "Tailwind CSS"],
    live: "http://localhost:5173",
    repo: "https://github.com/bivash103/portfolio",
    icon: "⚡",
  },
  {
    id: 5,
    title: "Weather App",
    description: "Real-time weather by city using OpenWeatherMap API. Clean UI with hourly forecast.",
    image: "https://images.unsplash.com/photo-1561484930-998b6a7b22e8?w=600&q=80",
    tech: ["React", "OpenWeatherMap API"],
    live: "#",
    repo: "https://github.com/bivash103/weather-app",
    icon: "🌤",
  },
  {
    id: 6,
    title: "Tic Tac Toe",
    description: "Classic game with an unbeatable AI using minimax algorithm.",
    image: "https://images.unsplash.com/photo-1606503153255-59d8b8b82176?w=600&q=80",
    tech: ["React", "Minimax AI"],
    live: "#",
    repo: "https://github.com/bivash103/tic-tac-toe",
    icon: "🎮",
  },
];

function ExternalIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path d="M2 2h4v1H3v6h6V7h1v4H2V2z" fill="currentColor" />
      <path d="M7 2h3v3h-1V3.7L5.35 7.35l-.7-.7L8.3 3H7V2z" fill="currentColor" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function FeaturedCard({ project, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative rounded-2xl overflow-hidden border border-[#2A2C30] bg-[#13141A] transition-all duration-500"
      style={{
        boxShadow: hovered ? `0 0 60px 0 ${project.badgeColor}22` : "none",
        borderColor: hovered ? project.badgeColor + "55" : "#2A2C30",
      }}
    >
      {/* Image */}
      <div className="relative overflow-hidden h-52 sm:h-64">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-70 group-hover:opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#13141A]/40 to-[#13141A]" />

        {/* badge */}
        <span
          className="absolute top-4 left-4 font-mono text-[10px] px-2.5 py-1 rounded-full border"
          style={{ color: project.badgeColor, borderColor: project.badgeColor + "55", background: project.badgeColor + "18" }}
        >
          {project.badge}
        </span>

        {/* index */}
        <span className="absolute top-4 right-4 font-mono text-[10px] text-[#8A8F98]">
          0{index + 1}
        </span>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-display font-semibold text-[#F5F3EE] text-xl mb-1">{project.title}</h3>
        <p className="font-mono text-xs text-[#8A8F98] mb-3">{project.tagline}</p>
        <p className="font-body text-sm text-[#6B6F7A] leading-relaxed mb-5">{project.description}</p>

        {/* tech stack */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map((t) => (
            <span key={t} className="font-mono text-[10px] px-2.5 py-1 rounded bg-[#1E1F25] text-[#8A8F98] border border-[#2A2C30]">
              {t}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-3">
          <a
            href={project.live}
            className="flex items-center gap-1.5 font-mono text-xs px-4 py-2 rounded bg-[#F5F3EE] text-[#0E0F11] hover:bg-[#FF8A3D] transition-all hover:-translate-y-0.5"
          >
            Live <ExternalIcon />
          </a>
          <a
            href={project.repo}
            className="flex items-center gap-1.5 font-mono text-xs px-4 py-2 rounded border border-[#2A2C30] text-[#8A8F98] hover:text-[#F5F3EE] hover:border-[#8A8F98] transition-all hover:-translate-y-0.5"
          >
            <GithubIcon /> GitHub
          </a>
        </div>
      </div>
    </div>
  );
}

function MiniCard({ project }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative rounded-xl overflow-hidden border border-[#2A2C30] bg-[#13141A] transition-all duration-400 flex flex-col"
      style={{
        boxShadow: hovered ? "0 0 40px 0 #FF8A3D22" : "none",
        borderColor: hovered ? "#FF8A3D55" : "#2A2C30",
      }}
    >
      {/* Image */}
      <div className="relative h-36 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#13141A]" />
        <span className="absolute top-3 left-3 text-xl">{project.icon}</span>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <h4 className="font-display font-semibold text-[#F5F3EE] text-base mb-1">{project.title}</h4>
        <p className="font-body text-xs text-[#6B6F7A] leading-relaxed mb-4 flex-1">{project.description}</p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.map((t) => (
            <span key={t} className="font-mono text-[9px] px-2 py-0.5 rounded bg-[#1E1F25] text-[#8A8F98] border border-[#2A2C30]">
              {t}
            </span>
          ))}
        </div>

        <div className="flex gap-2">
          <a
            href={project.live}
            className="flex items-center gap-1 font-mono text-[10px] px-3 py-1.5 rounded bg-[#1E1F25] text-[#FF8A3D] border border-[#FF8A3D]/30 hover:bg-[#FF8A3D] hover:text-[#0E0F11] transition-all"
          >
            Demo <ExternalIcon />
          </a>
          <a
            href={project.repo}
            className="flex items-center gap-1 font-mono text-[10px] px-3 py-1.5 rounded bg-[#1E1F25] text-[#8A8F98] border border-[#2A2C30] hover:text-[#F5F3EE] hover:border-[#8A8F98] transition-all"
          >
            <GithubIcon /> Code
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="bg-[#0E0F11] py-24 px-6 sm:px-10 relative overflow-hidden">
      {/* 
        Note: If you have a global CSS file, it's highly recommended to place this Google Font import there instead of here.
      */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500&family=JetBrains+Mono:wght@400;500&display=swap');
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-body { font-family: 'Inter', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.4; }
        }
        .glow { animation: pulseGlow 6s ease-in-out infinite; }
      `}</style>

      {/* ambient glow */}
      <div className="glow pointer-events-none absolute top-0 right-[20%] w-[400px] h-[400px] rounded-full bg-[#A78BFA] blur-[130px] opacity-20" />
      <div className="glow pointer-events-none absolute bottom-0 left-[10%] w-[350px] h-[350px] rounded-full bg-[#FF8A3D] blur-[130px] opacity-15" />

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Section header */}
        <div className="mb-16">
          <p className="font-mono text-xs text-[#8A8F98] mb-3">
            <span className="text-[#FF8A3D]">// </span>
            02. what I've built
          </p>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="font-display font-semibold text-[#F5F3EE] text-4xl sm:text-5xl tracking-tight">
              Featured<br />
              <span className="relative inline-block">
                Projects
                <span className="absolute left-0 -bottom-1 w-full h-[3px] bg-[#FF8A3D]" />
              </span>
            </h2>
            <a
              href="https://github.com/bivash103"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-[#8A8F98] hover:text-[#FF8A3D] transition-colors flex items-center gap-1.5 self-start sm:self-auto"
            >
              <GithubIcon /> view all on GitHub
            </a>
          </div>
        </div>

        {/* Featured projects — Grid adjusts nicely for 3 elements */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {FEATURED.map((project, i) => (
            <FeaturedCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* Divider + mini projects label */}
        <div className="flex items-center gap-4 mb-10">
          <span className="font-mono text-xs text-[#8A8F98]">
            <span className="text-[#FF8A3D]">// </span>
            other things I've built
          </span>
          <div className="flex-1 h-px bg-[#2A2C30]" />
        </div>

        {/* Mini projects — 3 col */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {MINI.map((project) => (
            <MiniCard key={project.id} project={project} />
          ))}
        </div>

      </div>
    </section>
  );
}