import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { motion } from "framer-motion";
import {
  Atom,
  Braces,
  Code2,
  Database,
  ExternalLink,
  GitBranch,
  Gamepad2,
  Mail,
  Menu,
  MonitorSmartphone,
  Music,
  PenTool,
  School,
  Server,
  Smartphone,
  Stethoscope,
  Wind,
  X,
  Zap,
} from "lucide-react";
import "./styles.css";

const navLinks = ["Home", "About", "Projects", "Contacts"];

const skills = [
  { name: "React", icon: Atom },
  { name: "Vite", icon: Zap },
  { name: "Node.js", icon: Server },
  { name: "Express", icon: Braces },
  { name: "MongoDB", icon: Database },
  { name: "Tailwind CSS", icon: Wind },
  { name: "Android", icon: Smartphone },
  { name: "GitHub", icon: GitBranch },
];

const services = [
  { title: "Web Development", icon: Code2 },
  { title: "Android Programming", icon: MonitorSmartphone },
  { title: "UI/UX Design", icon: PenTool },
];

const coreSystems = [
  {
    title: "AlgoCare",
    icon: Stethoscope,
    description:
      "Real-time OPD management system utilizing a moving average algorithm for real-time wait-time estimation.",
    tags: ["React", "Node.js", "FastAPI", "Healthcare"],
    liveUrl: "https://algocare.onrender.com/",
    githubUrl: "https://github.com/Ganeshmndl/AlgoCare",
  },
  {
    title: "School Management System",
    icon: School,
    description:
      "Production-style platform featuring admin authentication, student database management, teacher CRUD, and fee tracking.",
    tags: ["Node.js", "Express", "SQLite", "Backend"],
    liveUrl: "https://school-management-qyyi.onrender.com/",
    githubUrl: "https://github.com/Ganeshmndl/School-Project",
  },
  {
    title: "Music-Player-Clone",
    icon: Music,
    description:
      "A pixel-perfect UI clone modeled after Spotify, focusing on modern sidebar navigation and precise card layouts.",
    tags: ["HTML", "CSS", "UI Design"],
    liveUrl: "https://ganeshmndl.github.io/Music-Player-Clone/",
    githubUrl: "https://github.com/Ganeshmndl/My-Project",
  },
];

const gameProjects = [
  {
    title: "Flying Balen Game",
    icon: Gamepad2,
    description:
      "High-performance arcade game with dynamic backgrounds, custom collision systems, and power-ups.",
    tags: ["JavaScript", "Game Dev", "Mobile-Optimized"],
    liveUrl: "https://balendai.vercel.app/",
    githubUrl: "#projects",
  },
  {
    title: "Smart Tic Tac Toe",
    icon: Gamepad2,
    description:
      "Modern strategy game featuring an AI opponent, friend mode, and smooth interactive animations built with Tailwind CSS.",
    tags: ["Tailwind CSS", "AI Logic", "Games"],
    liveUrl: "https://ganeshmndl.github.io/Tic-tac-toe/",
    githubUrl: "https://github.com/Ganeshmndl/Tic-tac-toe",
  },
];

const stats = [
  { value: 10, suffix: "+", label: "Projects" },
  { value: 95, suffix: "%", label: "Success" },
  { value: 3, suffix: "rd", label: "Year CSE Student" },
];

function useCountUp(target) {
  const ref = useRef(null);
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStarted(true);
      },
      { threshold: 0.45 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return undefined;
    let frameId;
    const duration = 1100;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * eased));
      if (progress < 1) frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [started, target]);

  return { ref, count };
}

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/5 bg-[#1B222C]/70 backdrop-blur-[10px]">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          href="#home"
          className="text-sm font-extrabold tracking-wide text-white sm:text-base"
        >
          Ganesh Mandal
        </a>

        <div className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="nav-link text-xs font-semibold text-white/90 transition-colors hover:text-white"
            >
              {link}
            </a>
          ))}
        </div>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          onClick={() => setOpen((value) => !value)}
          className="grid h-10 w-10 place-items-center text-[#FF6B52] md:hidden"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-white/5 bg-[#1B222C]/95 px-5 py-4 backdrop-blur-[10px] md:hidden"
        >
          <div className="mx-auto grid max-w-7xl gap-3">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/5 hover:text-[#FF6B52]"
              >
                {link}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </header>
  );
}

function ButtonLink({ href, variant = "solid", children }) {
  const isSolid = variant === "solid";

  return (
    <motion.a
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      href={href}
      className={`inline-flex h-12 items-center justify-center gap-2 px-6 text-sm font-bold transition-colors sm:w-auto ${
        isSolid
          ? "bg-[#FF6B52] text-white shadow-[0_12px_35px_rgba(255,107,82,0.25)] hover:bg-[#ff7b65]"
          : "border border-[#FF6B52] text-white hover:bg-[#FF6B52]/10"
      }`}
    >
      {children}
    </motion.a>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid min-h-[680px] items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="order-1 text-center lg:col-span-7 lg:text-left"
          >
            <p className="mb-3 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
              Hello<span className="text-[#FF6B52]">.</span>
            </p>
            <h1 className="text-2xl font-medium leading-tight text-white sm:text-4xl lg:text-5xl">
              I'm{" "}
              <span className="underline decoration-[#FF6B52] decoration-2 underline-offset-8">
                Ganesh
              </span>
            </h1>
            <p className="mt-5 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
              Full-Stack Developer
            </p>
            <div className="mt-9 grid gap-4 sm:inline-flex sm:grid-cols-none">
              <ButtonLink href="#contacts">Got a project?</ButtonLink>
              <ButtonLink href="#about" variant="ghost">
                My resume
              </ButtonLink>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="relative order-2 flex justify-center lg:col-span-5"
          >
            <div className="profile-stage relative h-[360px] w-[340px] sm:h-[500px] sm:w-[480px] lg:h-[540px] lg:w-[520px]">
              <div className="hero-glow profile-glow absolute inset-0 m-auto rounded-full" />
              <div className="profile-ring absolute left-1/2 top-1/2 rounded-full" />
              <div className="profile-backdrop absolute left-1/2 top-1/2 rounded-full" />
              <span className="float-code left-1 top-16 sm:left-4 lg:-left-4">
                &lt;
              </span>
              <div className="profile-viewport absolute left-1/2 top-1/2 z-10 rounded-full">
                <img
                  src="/profile-source.png"
                  alt="Ganesh Mandal"
                  className="profile-portrait"
                />
              </div>
              <span className="float-code bottom-12 right-1 sm:right-3 lg:-right-4">
                &gt;
              </span>
            </div>
          </motion.div>
        </div>

        <SkillsRibbon />
      </div>
    </section>
  );
}

function SkillsRibbon() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      className="-mt-8 grid grid-cols-2 gap-2 bg-white/[0.02] p-3 sm:grid-cols-4 lg:grid-cols-8 lg:gap-0 lg:px-6 lg:py-5"
    >
      {skills.map(({ name, icon: Icon }) => (
        <div
          key={name}
          className="flex min-h-16 items-center justify-center gap-2 border border-white/5 bg-white/[0.03] px-3 text-xs font-semibold text-[#94A3B8] lg:border-0 lg:bg-transparent"
        >
          <Icon size={18} className="text-[#FF6B52]" />
          <span>{name}</span>
        </div>
      ))}
    </motion.div>
  );
}

function About() {
  return (
    <section id="about" className="scroll-mt-24 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="relative order-1 lg:col-span-5">
          <div className="service-line hidden lg:block" />
          <div className="grid gap-5">
            {services.map(({ title, icon: Icon }) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                whileHover={{ scale: 1.03 }}
                className="flex items-center gap-5 bg-white/[0.03] p-5 transition-colors hover:bg-white/[0.055]"
              >
                <div className="grid h-12 w-12 shrink-0 place-items-center border border-[#FF6B52]/40 text-[#FF6B52]">
                  <Icon size={24} />
                </div>
                <h3 className="text-base font-bold text-white">{title}</h3>
              </motion.article>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="order-2 lg:col-span-7"
        >
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.24em] text-[#FF6B52]">
            About Me
          </p>
          <h2 className="text-4xl font-black text-white sm:text-5xl">
            Building useful things with clean code.
          </h2>
          <p className="mt-6 max-w-3xl text-base leading-8 text-[#94A3B8]">
            I am Ganesh Mandal, a full-stack developer and 3rd year CSE student
            focused on practical web, Android, and UI experiences. I like
            turning real problems into interfaces that feel fast, readable, and
            dependable.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {stats.map((stat) => (
              <StatItem key={stat.label} {...stat} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function StatItem({ value, suffix, label }) {
  const { ref, count } = useCountUp(value);

  return (
    <div
      ref={ref}
      className="border border-white/5 bg-white/[0.03] p-5 text-center sm:text-left"
    >
      <p className="text-3xl font-black text-white">
        {count}
        <span className="text-[#FF6B52]"> {suffix}</span>
      </p>
      <p className="mt-2 text-sm font-medium text-[#94A3B8]">{label}</p>
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.24em] text-[#FF6B52]">
            Projects
          </p>
          <h2 className="text-4xl font-black text-white sm:text-5xl">
            Selected Work
          </h2>
        </div>

        <div className="mt-14">
          <div className="flex items-end justify-between gap-5">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#FF6B52]">
                Professional Projects
              </p>
              <h3 className="mt-3 text-3xl font-black text-white sm:text-4xl">
                Core Systems
              </h3>
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {coreSystems.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </div>

        <div className="mt-16">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#FF6B52]">
                Interactive Games
              </p>
              <h3 className="mt-3 flex items-center gap-3 text-3xl font-black text-white sm:text-4xl">
                <Gamepad2 size={32} className="text-[#54E6C7]" />
                Game Zone
              </h3>
            </div>
          </div>

          <div className="-mx-5 mt-8 flex snap-x gap-5 overflow-x-auto px-5 pb-4 sm:mx-0 sm:px-0 md:grid md:grid-cols-2 md:overflow-visible md:pb-0">
            {gameProjects.map((project) => (
              <ProjectCard
                key={project.title}
                project={project}
                variant="game"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, variant = "core" }) {
  const Icon = project.icon;
  const isGame = variant === "game";

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className={`group relative flex min-h-[320px] w-[86vw] shrink-0 snap-start flex-col justify-between overflow-hidden border bg-[#202832]/90 p-6 transition-all duration-[20ms] md:w-auto ${
        isGame
          ? "border-[#54E6C7]/20 hover:border-[#54E6C7]/60 hover:shadow-[0_18px_55px_rgba(84,230,199,0.18)]"
          : "border-white/7 hover:border-[#FF6B52]/55 hover:shadow-[0_18px_55px_rgba(255,107,82,0.16)]"
      }`}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      <div className="relative z-10">
        <div className="mb-8 flex items-start justify-between gap-4">
          <div
            className={`grid h-12 w-12 place-items-center border ${
              isGame
                ? "border-[#54E6C7]/45 bg-[#54E6C7]/10 text-[#54E6C7]"
                : "border-[#FF6B52]/45 bg-[#FF6B52]/10 text-[#FF6B52]"
            }`}
          >
            <Icon size={24} />
          </div>

          <div className="flex gap-2">
            <a
              href={project.githubUrl}
              aria-label={`${project.title} GitHub`}
              className="grid h-10 w-10 place-items-center border border-white/10 bg-white/[0.03] text-white/75 transition-colors hover:border-[#FF6B52]/50 hover:text-[#FF6B52]"
            >
              <GitBranch size={18} />
            </a>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} live preview`}
              className={`grid h-10 w-10 cursor-pointer place-items-center border bg-white/[0.03] text-white/75 transition-all duration-200 ${
                isGame
                  ? "border-white/10 hover:border-[#54E6C7]/70 hover:text-[#54E6C7] hover:shadow-[0_0_24px_rgba(84,230,199,0.22)]"
                  : "border-white/10 hover:border-[#FF6B52]/70 hover:text-[#FF6B52] hover:shadow-[0_0_24px_rgba(255,107,82,0.22)]"
              }`}
            >
              <ExternalLink size={18} />
            </a>
          </div>
        </div>

        <h4 className="text-2xl font-black text-white">{project.title}</h4>
        <p className="mt-4 text-sm leading-7 text-[#94A3B8]">
          {project.description}
        </p>
      </div>

      <div className="relative z-10 mt-8 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className={`border px-3 py-1 text-xs font-semibold ${
              isGame
                ? "border-[#54E6C7]/20 bg-[#54E6C7]/5 text-white/85"
                : "border-white/10 bg-white/[0.03] text-white/80"
            }`}
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

function Contacts() {
  return (
    <section id="contacts" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-8 border-y border-white/7 py-12 md:grid-cols-[1fr_auto]">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.24em] text-[#FF6B52]">
              Contacts
            </p>
            <h2 className="text-3xl font-black text-white sm:text-5xl">
              Got a project?
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-[#94A3B8]">
              I am open to web apps, Android interfaces, dashboards, and
              polished frontend builds.
            </p>
          </div>
          <ButtonLink href="mailto:ganesh@example.com">
            <Mail size={18} />
            Contact Me
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Contacts />
      </main>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
