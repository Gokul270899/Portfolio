import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "motion/react";
import { ArrowUpRight, Mail, Linkedin, ExternalLink, Menu, X } from "lucide-react";
import gokulPhoto from "../assets/gokul-photo.png";

const PROJECTS = [
  {
    id: 1,
    title: "Fintech Mobile App",
    category: "UI/UX Design",
    year: "2024",
    description: "End-to-end product design for a personal finance management app — from user research through high-fidelity prototype.",
    tags: ["Figma", "User Research", "Prototyping"],
    color: "#e8f542",
  },
  {
    id: 2,
    title: "Brand Identity System",
    category: "Branding",
    year: "2024",
    description: "Complete visual identity for a D2C skincare startup — logo, color system, typography, and packaging.",
    tags: ["Illustrator", "Brand Strategy", "Packaging"],
    color: "#ff6b35",
  },
  {
    id: 3,
    title: "E-Commerce Redesign",
    category: "UI/UX Design",
    year: "2023",
    description: "Conversion-focused redesign of a fashion e-commerce platform, increasing checkout completion by 34%.",
    tags: ["Figma", "A/B Testing", "Usability"],
    color: "#b8a9ff",
  },
  {
    id: 4,
    title: "SaaS Dashboard",
    category: "Product Design",
    year: "2023",
    description: "Analytics dashboard for a B2B SaaS platform — data-dense layouts built for clarity and fast decision-making.",
    tags: ["Figma", "Design System", "Data Viz"],
    color: "#42f5c8",
  },
  {
    id: 5,
    title: "Motion Brand Campaign",
    category: "Motion Design",
    year: "2023",
    description: "Social-first motion graphics campaign for a tech event — 12 assets across Instagram, LinkedIn, and YouTube.",
    tags: ["After Effects", "Motion", "Campaign"],
    color: "#f542a7",
  },
  {
    id: 6,
    title: "Design System — Atoms to Flows",
    category: "Design Systems",
    year: "2022",
    description: "Built a scalable component library from scratch for a startup scaling from 2 to 15 product designers.",
    tags: ["Figma", "Tokens", "Documentation"],
    color: "#f5a742",
  },
];

const SKILLS = [
  { name: "UI/UX Design", level: 95 },
  { name: "Figma", level: 98 },
  { name: "Branding & Identity", level: 88 },
  { name: "Motion Design", level: 80 },
  { name: "Adobe Creative Suite", level: 90 },
  { name: "Design Systems", level: 85 },
  { name: "User Research", level: 82 },
  { name: "Prototyping", level: 92 },
];

const TOOLS = ["Figma", "Adobe XD", "Illustrator", "Photoshop", "After Effects", "Premiere Pro", "Notion", "Framer"];

function NavBar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const links = ["About", "Work", "Skills", "Contact"];

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(10,10,10,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
      }}
    >
      <nav className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <a href="#" className="font-mono text-sm tracking-widest text-foreground/60 hover:text-primary transition-colors uppercase">
          GP.
        </a>
        <ul className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <li key={l}>
              <a
                href={`#${l.toLowerCase()}`}
                className="font-mono text-xs tracking-widest text-foreground/50 hover:text-foreground transition-colors uppercase"
              >
                {l}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="mailto:gokulparanth@gmail.com"
          className="hidden md:flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 text-xs font-bold tracking-widest uppercase hover:bg-primary/90 transition-colors"
        >
          Hire Me <ArrowUpRight size={12} />
        </a>
        <button className="md:hidden text-foreground" onClick={() => setOpen(!open)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-card border-t border-border px-6 py-6 flex flex-col gap-6">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className="font-mono text-xs tracking-widest text-foreground/60 hover:text-foreground uppercase"
              onClick={() => setOpen(false)}
            >
              {l}
            </a>
          ))}
          <a
            href="mailto:gokulparanth@gmail.com"
            className="flex items-center gap-2 bg-primary text-primary-foreground px-5 py-3 text-xs font-bold tracking-widest uppercase w-fit"
          >
            Hire Me <ArrowUpRight size={12} />
          </a>
        </div>
      )}
    </header>
  );
}

function FadeUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-end px-6 pb-20 pt-32 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
        <div>
          <FadeUp>
            <p className="font-mono text-xs tracking-widest text-primary uppercase mb-8">
              — UI/UX Designer &amp; Visual Storyteller
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h1
              className="font-display font-bold leading-none tracking-tight text-foreground mb-8"
              style={{
                fontSize: "clamp(3.5rem, 10vw, 10rem)",
                fontFamily: "'Space Grotesk', sans-serif",
              }}
            >
              Gokul
              <br />
              <span className="text-primary">Paranth.</span>
            </h1>
          </FadeUp>
        </div>
        <FadeUp delay={0.15} className="shrink-0 self-center md:self-start">
          <img
            src={gokulPhoto}
            alt="Gokul Paranth"
            className="w-40 h-40 md:w-56 md:h-56 rounded-full object-cover border-2 border-primary/40"
          />
        </FadeUp>
      </div>
      <FadeUp delay={0.2} className="flex flex-col md:flex-row md:items-end gap-8 md:gap-20">
        <p className="max-w-md text-muted-foreground text-lg leading-relaxed" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          Crafting digital experiences that live at the intersection of aesthetics and function.
          Based in India, working with startups and studios worldwide.
        </p>
        <div className="flex items-center gap-6">
          <a
            href="#work"
            className="flex items-center gap-3 group"
          >
            <span
              className="w-12 h-12 rounded-full border border-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300"
            >
              <ArrowUpRight size={16} className="text-primary group-hover:text-primary-foreground" />
            </span>
            <span className="font-mono text-xs tracking-widest text-foreground/60 uppercase group-hover:text-foreground transition-colors">
              View Work
            </span>
          </a>
        </div>
      </FadeUp>

      <div className="mt-20 pt-10 border-t border-border grid grid-cols-3 gap-8 max-w-lg">
        {[["3+", "Years Experience"], ["40+", "Projects Shipped"], ["20+", "Happy Clients"]].map(([num, label]) => (
          <div key={label}>
            <p className="text-3xl font-bold text-foreground" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{num}</p>
            <p className="font-mono text-xs text-muted-foreground tracking-wide mt-1">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-32 px-6 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-16 items-start">
        <FadeUp>
          <div>
            <p className="font-mono text-xs tracking-widest text-primary uppercase mb-6">— About</p>
            <h2
              className="text-5xl md:text-6xl font-bold text-foreground leading-tight"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Design that
              <br />
              <span className="text-muted-foreground">thinks first.</span>
            </h2>
          </div>
        </FadeUp>
        <FadeUp delay={0.15}>
          <div className="flex flex-col gap-6">
            <p className="text-muted-foreground leading-relaxed" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              I&apos;m Gokul Paranth — a UI/UX designer and visual creative based in India with a passion for
              turning complex problems into clear, beautiful digital solutions. My work spans mobile apps,
              web platforms, branding systems, and motion design.
            </p>
            <p className="text-muted-foreground leading-relaxed" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              I believe great design is invisible — it guides users intuitively, communicates brand personality
              without shouting, and makes the complex feel effortless. Every pixel is intentional.
            </p>
            <div className="flex flex-wrap gap-3 pt-4">
              {TOOLS.map((tool) => (
                <span
                  key={tool}
                  className="font-mono text-xs tracking-wider px-4 py-2 border border-border text-muted-foreground hover:border-primary hover:text-primary transition-colors"
                >
                  {tool}
                </span>
              ))}
            </div>
            <a
              href="https://www.behance.net/gokulparanth"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-primary font-mono text-xs tracking-widest uppercase hover:gap-4 transition-all mt-2"
            >
              View Behance Profile <ExternalLink size={12} />
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: typeof PROJECTS[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  return (
    <FadeUp delay={index * 0.07}>
      <div
        className="group border border-border p-8 cursor-pointer transition-all duration-500 relative overflow-hidden"
        style={{ background: hovered ? "#111111" : "transparent" }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div
          className="absolute top-0 left-0 w-1 h-full transition-all duration-500"
          style={{ background: hovered ? project.color : "transparent" }}
        />
        <div className="flex items-start justify-between mb-6">
          <div>
            <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase mb-2">
              {project.category} — {project.year}
            </p>
            <h3
              className="text-2xl font-bold text-foreground group-hover:text-foreground transition-colors"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {project.title}
            </h3>
          </div>
          <div
            className="w-10 h-10 flex items-center justify-center border border-border flex-shrink-0 ml-4 transition-all duration-300 group-hover:border-primary group-hover:bg-primary"
          >
            <ArrowUpRight
              size={14}
              className="text-muted-foreground group-hover:text-primary-foreground transition-colors"
            />
          </div>
        </div>
        <p className="text-muted-foreground text-sm leading-relaxed mb-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-xs px-3 py-1 transition-colors"
              style={{
                background: hovered ? `${project.color}15` : "rgba(255,255,255,0.04)",
                color: hovered ? project.color : "#888880",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </FadeUp>
  );
}

function Work() {
  return (
    <section id="work" className="py-32 px-6 max-w-7xl mx-auto">
      <FadeUp>
        <div className="flex items-end justify-between mb-16">
          <div>
            <p className="font-mono text-xs tracking-widest text-primary uppercase mb-4">— Selected Work</p>
            <h2
              className="text-5xl md:text-6xl font-bold text-foreground"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Projects
            </h2>
          </div>
          <a
            href="https://www.behance.net/gokulparanth"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 font-mono text-xs tracking-widest text-muted-foreground uppercase hover:text-primary transition-colors"
          >
            All Work <ExternalLink size={12} />
          </a>
        </div>
      </FadeUp>
      <div className="grid md:grid-cols-2 gap-px bg-border">
        {PROJECTS.map((project, i) => (
          <div key={project.id} className="bg-background">
            <ProjectCard project={project} index={i} />
          </div>
        ))}
      </div>
    </section>
  );
}

function SkillBar({ skill, index }: { skill: typeof SKILLS[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <div ref={ref} className="flex flex-col gap-2">
      <div className="flex justify-between items-center">
        <span className="font-mono text-xs tracking-wider text-foreground/70 uppercase">{skill.name}</span>
        <span className="font-mono text-xs text-primary">{skill.level}%</span>
      </div>
      <div className="h-px bg-border relative overflow-hidden">
        <motion.div
          className="absolute top-0 left-0 h-full bg-primary"
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : {}}
          transition={{ duration: 1.2, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  );
}

function Skills() {
  return (
    <section id="skills" className="py-32 px-6 border-t border-border" style={{ background: "#0d0d0d" }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-20">
          <FadeUp>
            <div>
              <p className="font-mono text-xs tracking-widest text-primary uppercase mb-6">— Expertise</p>
              <h2
                className="text-5xl font-bold text-foreground mb-12"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                What I
                <br />
                do best.
              </h2>
              <p className="text-muted-foreground leading-relaxed" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Three years of shipping products across industries — fintech, e-commerce, SaaS,
                and consumer apps — has sharpened both my craft and my process.
              </p>
            </div>
          </FadeUp>
          <FadeUp delay={0.15}>
            <div className="flex flex-col gap-8 pt-16">
              {SKILLS.map((skill, i) => (
                <SkillBar key={skill.name} skill={skill} index={i} />
              ))}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-32 px-6 border-t border-border max-w-7xl mx-auto">
      <FadeUp>
        <p className="font-mono text-xs tracking-widest text-primary uppercase mb-8">— Get In Touch</p>
      </FadeUp>
      <FadeUp delay={0.1}>
        <h2
          className="font-bold text-foreground leading-none mb-16"
          style={{
            fontSize: "clamp(3rem, 8vw, 8rem)",
            fontFamily: "'Space Grotesk', sans-serif",
          }}
        >
          Let&apos;s build
          <br />
          something
          <br />
          <span className="text-primary">great.</span>
        </h2>
      </FadeUp>
      <FadeUp delay={0.2}>
        <div className="flex flex-col md:flex-row gap-6">
          <a
            href="mailto:gokulparanth@gmail.com"
            className="flex items-center gap-4 group border border-border px-8 py-5 hover:border-primary transition-all duration-300"
          >
            <Mail size={18} className="text-muted-foreground group-hover:text-primary transition-colors" />
            <div>
              <p className="font-mono text-xs tracking-wider text-muted-foreground uppercase mb-0.5">Email</p>
              <p className="text-foreground text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                gokulparanth@gmail.com
              </p>
            </div>
            <ArrowUpRight size={14} className="ml-auto text-muted-foreground group-hover:text-primary transition-colors" />
          </a>
          <a
            href="https://www.behance.net/gokulparanth"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 group border border-border px-8 py-5 hover:border-primary transition-all duration-300"
          >
            <ExternalLink size={18} className="text-muted-foreground group-hover:text-primary transition-colors" />
            <div>
              <p className="font-mono text-xs tracking-wider text-muted-foreground uppercase mb-0.5">Behance</p>
              <p className="text-foreground text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                behance.net/gokulparanth
              </p>
            </div>
            <ArrowUpRight size={14} className="ml-auto text-muted-foreground group-hover:text-primary transition-colors" />
          </a>
          <a
            href="https://www.linkedin.com/in/gokul-paranthaman-6969b52a2"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 group border border-border px-8 py-5 hover:border-primary transition-all duration-300"
          >
            <Linkedin size={18} className="text-muted-foreground group-hover:text-primary transition-colors" />
            <div>
              <p className="font-mono text-xs tracking-wider text-muted-foreground uppercase mb-0.5">LinkedIn</p>
              <p className="text-foreground text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                linkedin.com/in/gokul-paranthaman
              </p>
            </div>
            <ArrowUpRight size={14} className="ml-auto text-muted-foreground group-hover:text-primary transition-colors" />
          </a>
        </div>
      </FadeUp>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border px-6 py-8 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
      <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
        © 2024 Gokul Paranth — All rights reserved
      </p>
      <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
        Designed & Built with intention
      </p>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
      <NavBar />
      <main>
        <Hero />
        <About />
        <Work />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
