import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { AnimatePresence, motion } from "framer-motion";
import {
  Atom,
  UserCheck,
  Search,
  ScanFace,
  Radio,
  Map,
  Bell,
  BarChart3,
  Braces,
  Globe,
  FolderKanban,
  Download,
  Briefcase,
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


const typingPhrases = [
  "Full-Stack Developer",
  "Building AI-Powered Applications",
  "Agentic AI Developer",
  "React • Node.js • FastAPI",
];

const heroSocialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/Ganeshmndl",
    icon: GitBranch,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ganesh-mandal-9b3419300/",
    icon: Briefcase,
  },
  {
    label: "Email",
    href: "mailto:ganeshmndl168@gmail.com",
    icon: Mail,
  },
  {
    label: "Projects",
    href: "#projects",
    icon: Globe,
  },
];

const heroMetrics = [
  {
    icon: String.fromCodePoint(0x1F680),
    label: "8+ Projects",
  },
  {
    icon: String.fromCodePoint(0x1F916),
    label: "AI & Full-Stack",
  },
  {
    icon: String.fromCodePoint(0x1F4BC),
    label: "Agentic AI Intern",
  },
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

const featuredProject = {
  title: "CrowdCare",
  subtitle: "AI-Assisted Crowd Safety & Missing Person Management Platform",
  status: `${String.fromCodePoint(0x1F6A7)} Active Development`,
  description:
    "CrowdCare is a full-stack platform designed to improve safety during large public events by helping attendees, committees, and administrators manage missing person reports, found person reports, emergency SOS requests, family coordination, AI-assisted face matching, and event management through dedicated dashboards.",
  liveUrl: "https://crowd-management-tawny.vercel.app/",
  githubUrl: "https://github.com/Ganeshmndl/Crowd-Management",
  stack: [
    "React",
    "Vite",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "MongoDB",
    "JWT",
    "Cloudinary",
    "Leaflet",
    "Recharts",
    "face-api.js",
  ],
  gallery: [
    {
      title: "User Dashboard",
      src: "/crowdcare-gallery/user-dashboard.png",
    },
    {
      title: "Committee Dashboard",
      src: "/crowdcare-gallery/committee-dashboard.png",
    },
    {
      title: "Reports Management",
      src: "/crowdcare-gallery/committe-dashboard1.png",
    },
    {
      title: "AI Match Center",
      description:
        "AI-assisted face matching interface that compares missing and found reports using facial similarity, match scoring, and candidate verification workflow.",
      src: "/crowdcare-gallery/AI-match-center.png",
    },
    {
      title: "Admin Dashboard",
      src: "/crowdcare-gallery/admin-dashboard.png",
    },
    {
      title: "Analytics Dashboard",
      src: "/crowdcare-gallery/admin-dashboard.png",
    },
    {
      title: "Event Management",
      src: "/crowdcare-gallery/event-management.png",
    },
  ],
  features: [
    { label: "Multi-role Authentication", icon: Braces },
    { label: "Missing Person Reports", icon: Search },
    { label: "Found Person Reports", icon: UserCheck },
    { label: "Committee Dashboard", icon: MonitorSmartphone },
    { label: "Admin Dashboard", icon: Code2 },
    { label: "Analytics", icon: BarChart3 },
    { label: "Interactive Maps", icon: Map },
    { label: "AI Face Matching", icon: ScanFace },
    { label: "SOS Center", icon: Radio },
    { label: "Notifications", icon: Bell },
  ],
};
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

function useTypewriter(phrases) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex];
    const isComplete = displayText === currentPhrase;
    const isEmpty = displayText === "";
    const delay = isComplete && !isDeleting ? 2000 : isDeleting ? 35 : 60;

    const timeoutId = window.setTimeout(() => {
      if (!isDeleting && isComplete) {
        setIsDeleting(true);
        return;
      }

      if (isDeleting && isEmpty) {
        setIsDeleting(false);
        setPhraseIndex((current) => (current + 1) % phrases.length);
        return;
      }

      setDisplayText((current) =>
        isDeleting
          ? currentPhrase.slice(0, Math.max(current.length - 1, 0))
          : currentPhrase.slice(0, current.length + 1),
      );
    }, delay);

    return () => window.clearTimeout(timeoutId);
  }, [displayText, isDeleting, phraseIndex, phrases]);

  return displayText;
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

function ButtonLink({ href, variant = "solid", target, download, children }) {
  const isSolid = variant === "solid";

  return (
    <motion.a
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.98 }}
      href={href}
      target={target}
      rel={target === "_blank" ? "noreferrer" : undefined}
      className={`inline-flex h-12 items-center justify-center gap-2 px-6 text-sm font-bold transition-all duration-200 sm:w-auto ${
        isSolid
          ? "bg-[#FF6B52] text-white shadow-[0_12px_35px_rgba(255,107,82,0.25)] hover:bg-[#ff7b65] hover:shadow-[0_16px_42px_rgba(255,107,82,0.32)] active:translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B52]/70"
          : "border border-[#FF6B52] text-white hover:bg-[#FF6B52]/10 hover:shadow-[0_16px_42px_rgba(255,107,82,0.12)] active:translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B52]/70"
      }`}
    >
      {children}
    </motion.a>
  );
}

function Hero() {
  const typedText = useTypewriter(typingPhrases);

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
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-[#54E6C7]/25 bg-[#54E6C7]/10 px-4 py-2 text-xs font-bold text-[#54E6C7] shadow-[0_0_28px_rgba(84,230,199,0.08)] lg:mx-0"
            >
              <span className="h-2 w-2 rounded-full bg-[#54E6C7] shadow-[0_0_16px_rgba(84,230,199,0.8)]" />
              Available for Opportunities
            </motion.div>

            <p className="text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
              Hello<span className="text-[#FF6B52]">.</span>
            </p>
            <h1 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
              I'm{" "}
              <span className="font-black underline decoration-[#FF6B52] decoration-2 underline-offset-8">
                Ganesh
              </span>
            </h1>
            <p className="mt-6 flex h-[7.5rem] items-start justify-center text-3xl font-black leading-tight text-white sm:h-[7rem] sm:text-5xl lg:h-[8.5rem] lg:justify-start lg:text-6xl">
              {typedText}
              <span className="typing-cursor ml-1 text-[#FF6B52]">|</span>
            </p>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#94A3B8] sm:text-lg lg:mx-0">
              I build scalable full-stack applications and AI-powered solutions
              that solve real-world problems using modern technologies.
            </p>
            <div className="mx-auto mt-6 grid w-full max-w-2xl grid-cols-1 gap-3 sm:flex sm:flex-wrap sm:justify-center lg:mx-0 lg:justify-start">
              {heroMetrics.map(({ icon, label }) => (
                <motion.div
                  key={label}
                  whileHover={{ y: -2, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 280, damping: 22 }}
                  className="inline-flex items-center justify-center gap-2 border border-white/10 bg-white/[0.035] px-3.5 py-2 text-xs font-bold text-white/85 shadow-[0_10px_28px_rgba(0,0,0,0.12)] transition-colors duration-200 hover:border-[#54E6C7]/35 hover:bg-white/[0.055] sm:justify-start"
                >
                  <span>{icon}</span>
                  <span>{label}</span>
                </motion.div>
              ))}
            </div>
            <div className="mt-8 grid gap-4 sm:inline-flex sm:grid-cols-none">
              <ButtonLink href="#projects">
                <FolderKanban size={18} />
                View Projects
              </ButtonLink>
              <ButtonLink href="/Resume.pdf" variant="ghost" download="Ganesh-Mandal-Resume.pdf">
                <Download size={18} />
                Download Resume
              </ButtonLink>
            </div>

            <div className="mt-7 flex justify-center gap-3 lg:justify-start">
              {heroSocialLinks.map(({ label, href, icon: Icon }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  whileHover={{ y: -3, scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  className="hero-social group relative grid h-11 w-11 place-items-center border border-white/10 bg-white/[0.03] text-white/75 transition-colors duration-200 hover:border-[#54E6C7]/60 hover:text-[#54E6C7] hover:shadow-[0_12px_35px_rgba(84,230,199,0.16)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#54E6C7]/70"
                >
                  <Icon size={18} />
                  <span className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap border border-white/10 bg-[#202832] px-2.5 py-1 text-xs font-bold text-white opacity-0 shadow-[0_12px_35px_rgba(0,0,0,0.25)] transition-opacity duration-200 group-hover:opacity-100">
                    {label}
                  </span>
                </motion.a>
              ))}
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
      className="mt-8 grid grid-cols-2 gap-2 bg-white/[0.02] p-3 sm:grid-cols-4 lg:grid-cols-8 lg:gap-0 lg:px-6 lg:py-5"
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

        <FeaturedProject project={featuredProject} />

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

function FeaturedProject({ project }) {
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const gallery = project.gallery ?? [];

  const showPreviousImage = () => {
    setActiveImage((current) =>
      current === 0 ? gallery.length - 1 : current - 1,
    );
  };

  const showNextImage = () => {
    setActiveImage((current) =>
      current === gallery.length - 1 ? 0 : current + 1,
    );
  };

  useEffect(() => {
    if (!isGalleryOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsGalleryOpen(false);
      if (event.key === "ArrowLeft") showPreviousImage();
      if (event.key === "ArrowRight") showNextImage();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [gallery.length, isGalleryOpen]);
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ type: "spring", stiffness: 240, damping: 24 }}
      className="relative mt-14 overflow-hidden border border-[#54E6C7]/20 bg-[#202832]/90 p-6 shadow-[0_18px_70px_rgba(84,230,199,0.08)] sm:p-8 lg:p-10"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#54E6C7]/45 to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 translate-x-1/3 -translate-y-1/3 rounded-full bg-[#54E6C7]/10 blur-3xl" />

      <div className="relative z-10 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#54E6C7]">
            Featured Project
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#94A3B8]">
            The project I&apos;m currently developing and continuously improving.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <span className="border border-[#54E6C7]/30 bg-[#54E6C7]/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#54E6C7]">
              {project.status}
            </span>
          </div>

          <h3 className="mt-6 text-4xl font-black text-white sm:text-5xl">
            {project.title}
          </h3>
          <p className="mt-3 text-lg font-bold leading-8 text-white/90">
            {project.subtitle}
          </p>
          <p className="mt-5 max-w-3xl text-sm leading-7 text-[#94A3B8]">
            {project.description}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 bg-[#54E6C7] px-6 text-sm font-bold text-[#1B222C] shadow-[0_12px_35px_rgba(84,230,199,0.2)] transition-colors hover:bg-[#7af0d6]"
            >
              <ExternalLink size={18} />
              Live Demo
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 border border-[#54E6C7]/60 px-6 text-sm font-bold text-white transition-colors hover:bg-[#54E6C7]/10"
            >
              <GitBranch size={18} />
              GitHub
            </motion.a>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={() => setIsGalleryOpen(true)}
              className="inline-flex h-12 items-center justify-center gap-2 border border-[#54E6C7]/60 px-6 text-sm font-bold text-white transition-colors hover:bg-[#54E6C7]/10"
            >
              {String.fromCodePoint(0x1F5BC)} Gallery
            </motion.button>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-semibold text-white/80"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="relative min-h-[330px] overflow-hidden border border-white/10 bg-[#1B222C] p-5 shadow-[inset_0_0_55px_rgba(84,230,199,0.06)] sm:min-h-[410px]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,rgba(84,230,199,0.18),transparent_45%)]" />
          <div className="relative z-10 h-full min-h-[290px] border border-white/10 bg-white/[0.025] p-4 sm:min-h-[370px]">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#54E6C7]">
                  CrowdCare
                </p>
                <p className="mt-1 text-sm text-white/75">
                  Safety Operations Console
                </p>
              </div>
              <span className="h-3 w-3 rounded-full bg-[#54E6C7] shadow-[0_0_22px_rgba(84,230,199,0.75)]" />
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {project.features.map(({ label, icon: Icon }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 border border-white/10 bg-[#202832]/80 p-3 text-sm font-semibold text-white/85"
                >
                  <Icon size={18} className="shrink-0 text-[#54E6C7]" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <CrowdCareGalleryModal
        images={gallery}
        activeImage={activeImage}
        isOpen={isGalleryOpen}
        onClose={() => setIsGalleryOpen(false)}
        onPrevious={showPreviousImage}
        onNext={showNextImage}
        onSelect={setActiveImage}
      />
    </motion.div>
  );
}

function CrowdCareGalleryModal({
  images,
  activeImage,
  isOpen,
  onClose,
  onPrevious,
  onNext,
  onSelect,
}) {
  const currentImage = images[activeImage];

  return (
    <AnimatePresence>
      {isOpen && currentImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0B1118]/85 p-4 backdrop-blur-md sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 18 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="relative w-full max-w-6xl overflow-hidden rounded-lg border border-[#54E6C7]/25 bg-[#202832] p-4 shadow-[0_25px_90px_rgba(0,0,0,0.55)] sm:p-5"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close gallery"
              onClick={onClose}
              className="absolute right-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-md border border-white/10 bg-[#1B222C]/90 text-white/80 transition-colors hover:border-[#54E6C7]/60 hover:text-[#54E6C7]"
            >
              <X size={20} />
            </button>

            <div className="mb-4 pr-12">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#54E6C7]">
                CrowdCare Gallery
              </p>
              <h3 className="mt-2 text-2xl font-black text-white sm:text-3xl">
                {currentImage.title}
              </h3>
            </div>

            <div className="relative overflow-hidden rounded-md border border-white/10 bg-[#1B222C]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentImage.src}
                  src={currentImage.src}
                  alt={`${currentImage.title} screenshot`}
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.015 }}
                  transition={{ duration: 0.22 }}
                  className="h-[48vh] w-full object-contain sm:h-[62vh]"
                />
              </AnimatePresence>

              <button
                type="button"
                aria-label="Previous screenshot"
                onClick={onPrevious}
                className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-md border border-white/10 bg-[#1B222C]/85 text-2xl font-bold text-white/85 backdrop-blur transition-colors hover:border-[#54E6C7]/60 hover:text-[#54E6C7]"
              >
                ‹
              </button>
              <button
                type="button"
                aria-label="Next screenshot"
                onClick={onNext}
                className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-md border border-white/10 bg-[#1B222C]/85 text-2xl font-bold text-white/85 backdrop-blur transition-colors hover:border-[#54E6C7]/60 hover:text-[#54E6C7]"
              >
                ›
              </button>
            </div>

            <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
              {images.map((image, index) => (
                <button
                  key={image.src}
                  type="button"
                  onClick={() => onSelect(index)}
                  className={`min-w-[150px] rounded-md border p-1 text-left transition-colors ${
                    activeImage === index
                      ? "border-[#54E6C7] bg-[#54E6C7]/10"
                      : "border-white/10 bg-white/[0.03] hover:border-[#54E6C7]/50"
                  }`}
                >
                  <img
                    src={image.src}
                    alt={`${image.title} thumbnail`}
                    className="h-20 w-full rounded-sm object-cover"
                  />
                  <span className="mt-2 block px-1 pb-1 text-xs font-bold text-white/85">
                    {image.title}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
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
          <ButtonLink href="mailto:ganeshmndl168@gmail.com">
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
