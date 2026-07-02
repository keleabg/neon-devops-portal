import { useState, useEffect, useRef, useCallback } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
  AnimatePresence,
} from "framer-motion";
import {
  Menu,
  X,
  Download,
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  Terminal,
  Play,
  Server,
  Cloud,
  Cpu,
  Globe,
  Circle,
} from "lucide-react";
import { toast } from "sonner";
import {
  BRAND,
  NAV_LINKS,
  HERO,
  TERMINAL_COMMANDS,
  ABOUT,
  STATS,
  TECH_STACK,
  PROJECTS,
  TESTIMONIALS,
  CONTACT,
  FOOTER,
} from "./constants";

// ============================================================
// HOOKS
// ============================================================

function useTypewriter(
  commands: readonly string[],
  typingSpeed = 50,
  pauseBetween = 2500
) {
  const [displayed, setDisplayed] = useState("");
  const [cmdIndex, setCmdIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const cmd = commands[cmdIndex];
    if (!cmd) return;

    if (paused) {
      const t = setTimeout(() => {
        setPaused(false);
        setIsDeleting(true);
      }, pauseBetween);
      return () => clearTimeout(t);
    }

    const speed = isDeleting ? typingSpeed / 2 : typingSpeed;
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (charIndex < cmd.length) {
          setDisplayed(cmd.slice(0, charIndex + 1));
          setCharIndex(charIndex + 1);
        } else {
          setPaused(true);
        }
      } else {
        if (charIndex > 0) {
          setDisplayed(cmd.slice(0, charIndex - 1));
          setCharIndex(charIndex - 1);
        } else {
          setIsDeleting(false);
          setCmdIndex((cmdIndex + 1) % commands.length);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, paused, cmdIndex, commands, typingSpeed, pauseBetween]);

  return displayed;
}

function useCustomCursor(reduce: boolean) {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { stiffness: 600, damping: 40 });
  const springY = useSpring(cursorY, { stiffness: 600, damping: 40 });
  const dotScale = useMotionValue(1);

  useEffect(() => {
    if (reduce) return;
    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [reduce, cursorX, cursorY]);

  useEffect(() => {
    if (reduce) return;
    const enter = () => dotScale.set(2.5);
    const leave = () => dotScale.set(1);
    const down = () => dotScale.set(0.6);
    const up = () => dotScale.set(2.5);

    const links = document.querySelectorAll("a, button, [data-cursor-hover]");
    links.forEach((el) => {
      el.addEventListener("mouseenter", enter);
      el.addEventListener("mouseleave", leave);
      el.addEventListener("mousedown", down);
      el.addEventListener("mouseup", up);
    });
    return () => {
      links.forEach((el) => {
        el.removeEventListener("mouseenter", enter);
        el.removeEventListener("mouseleave", leave);
        el.removeEventListener("mousedown", down);
        el.removeEventListener("mouseup", up);
      });
    };
  }, [reduce, dotScale]);

  return { springX, springY, dotScale };
}

// ============================================================
// TECH ICONS (Inline SVG)
// ============================================================

function TechIcon({ name }: { name: string }) {
  const icons: Record<string, React.ReactNode> = {
    Kubernetes: (
      <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 2v8M12 14v8M2 12h8M14 12h8" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
    Docker: (
      <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8">
        <rect x="2" y="6" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M7 11h2M11 11h2M15 11h2M7 14h4M13 14h4M9 8h2" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
    AWS: (
      <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8">
        <ellipse cx="12" cy="15" rx="9" ry="5" stroke="currentColor" strokeWidth="1.5" />
        <ellipse cx="12" cy="9" rx="6" ry="3.5" stroke="currentColor" strokeWidth="1.5" />
        <ellipse cx="12" cy="5" rx="3" ry="2" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
    Terraform: (
      <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8">
        <polygon points="12,2 22,9 22,18 12,22 2,18 2,9" stroke="currentColor" strokeWidth="1.5" />
        <polygon points="12,2 22,9 12,17 2,9" stroke="currentColor" strokeWidth="1" opacity="0.4" />
      </svg>
    ),
    "GitHub Actions": (
      <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8">
        <path d="M12 2l9 5v10l-9 5-9-5V7z" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 14l4-2.5V6.5L12 4 8 6.5v3" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="12" cy="14" r="1.5" fill="currentColor" />
      </svg>
    ),
    Prometheus: (
      <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 2v4M12 18v4M2 12h4M18 12h4" stroke="currentColor" strokeWidth="1" opacity="0.3" />
        <path d="M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="3" fill="currentColor" opacity="0.5" />
      </svg>
    ),
    ArgoCD: (
      <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8">
        <path d="M4 20V4l8 8-8 8z" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 12l8-8v16l-8-8z" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      </svg>
    ),
    Helm: (
      <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8">
        <path d="M6 12a6 6 0 0112 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M18 12a6 6 0 01-12 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="12" cy="6" r="2" fill="currentColor" opacity="0.5" />
      </svg>
    ),
  };
  return <>{icons[name] ?? <Server className="w-8 h-8" />}</>;
}

// ============================================================
// COMPONENTS
// ============================================================

function Cursor({
  springX,
  springY,
  dotScale,
  reduce,
}: {
  springX: any;
  springY: any;
  dotScale: any;
  reduce: boolean;
}) {
  if (reduce) return null;
  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-6 h-6 rounded-full border border-neon-cyan/40 pointer-events-none z-[9999]"
        style={{ x: springX, y: springY, translateX: "-50%", translateY: "-50%" }}
      />
      <motion.div
        className="fixed top-0 left-0 w-[6px] h-[6px] rounded-full bg-neon-cyan pointer-events-none z-[9999]"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
          scale: dotScale,
        }}
      />
    </>
  );
}

function Navbar({
  mobileOpen,
  toggleMobile,
}: {
  mobileOpen: boolean;
  toggleMobile: () => void;
}) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-dark-900/80 backdrop-blur-xl border-b border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative w-9 h-9">
            <svg viewBox="0 0 36 36" className="w-9 h-9">
              <polygon
                points="18,2 33,10 33,26 18,34 3,26 3,10"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-neon-cyan transition-colors group-hover:text-neon-green"
              />
              <circle cx="18" cy="18" r="4" className="fill-neon-cyan/30" />
            </svg>
          </div>
          <span className="font-mono text-sm font-semibold text-white tracking-tight hidden sm:block">
            {BRAND.name.split(" ")[0].toLowerCase()}
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-gray-400 hover:text-neon-cyan transition-colors font-mono tracking-wide"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href={BRAND.resumeUrl}
            className="inline-flex items-center gap-2 px-4 py-2 border border-neon-cyan/30 text-neon-cyan text-sm font-mono rounded-full hover:bg-neon-cyan/10 hover:border-neon-cyan/60 transition-all"
          >
            <Download className="w-4 h-4" />
            Resume
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-gray-400 p-2"
          onClick={toggleMobile}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-dark-800 border-b border-white/[0.04] overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-gray-400 hover:text-neon-cyan transition-colors font-mono py-2"
                  onClick={toggleMobile}
                >
                  {link.label}
                </a>
              ))}
              <a
                href={BRAND.resumeUrl}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 border border-neon-cyan/30 text-neon-cyan text-sm font-mono rounded-full hover:bg-neon-cyan/10 transition-all mt-2"
              >
                <Download className="w-4 h-4" />
                Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function HeroSection({ typedCmd }: { typedCmd: string }) {
  const reduce = useReducedMotion();

  return (
    <section className="relative min-h-[100dvh] pt-24 pb-16 flex items-center bg-dark-900">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Copy */}
          <div>
            <motion.p
              initial={reduce ? {} : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-mono text-[11px] uppercase tracking-[0.2em] text-neon-cyan mb-4"
            >
              {HERO.eyebrow}
            </motion.p>
            <motion.h1
              initial={reduce ? {} : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05] text-white mb-6"
            >
              <span>
                {HERO.headlineLine1}
                <br />
                {HERO.headlineLine2}
              </span>
            </motion.h1>
            <motion.p
              initial={reduce ? {} : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-gray-400 text-base leading-relaxed max-w-[58ch] mb-8"
            >
              {HERO.subtext}
            </motion.p>
            <motion.div
              initial={reduce ? {} : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-6 py-3 bg-neon-cyan text-dark-900 font-mono text-sm font-semibold rounded-full hover:bg-neon-green transition-colors"
              >
                {HERO.ctaPrimary}
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 border border-gray-700 text-gray-300 font-mono text-sm rounded-full hover:border-neon-cyan/40 hover:text-neon-cyan transition-all"
              >
                {HERO.ctaSecondary}
              </a>
            </motion.div>
          </div>

          {/* Right: Terminal */}
          <motion.div
            initial={reduce ? {} : { opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative"
          >
            <div className="bg-dark-800/80 border border-white/[0.06] rounded-xl overflow-hidden shadow-2xl shadow-neon-cyan/5">
              {/* Terminal header */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.04] bg-dark-700/50">
                <Circle className="w-3 h-3 fill-red-500 text-red-500" />
                <Circle className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                <Circle className="w-3 h-3 fill-green-500 text-green-500" />
                <span className="ml-3 text-[11px] font-mono text-gray-500">
                  alex@vossops ~/
                </span>
              </div>
              {/* Terminal body */}
              <div className="p-5 font-mono text-sm leading-relaxed min-h-[220px]">
                <div className="flex items-start gap-2 text-neon-green">
                  <span>$</span>
                  <span>
                    {typedCmd}
                    <span className="inline-block w-[8px] h-[16px] bg-neon-cyan ml-[1px] align-middle animate-[blink-cursor_1s_step-end_infinite]" />
                  </span>
                </div>
                <div className="mt-3 text-gray-500 text-xs border-l-2 border-neon-cyan/20 pl-3">
                  {TERMINAL_COMMANDS.map(
                    (tc) =>
                      typedCmd === tc.cmd && (
                        <span key={tc.cmd} className="text-gray-400">
                          {tc.output}
                        </span>
                      )
                  )}
                </div>
              </div>
            </div>
            {/* Decorative scan line */}
            <div className="absolute inset-0 rounded-xl overflow-hidden pointer-events-none opacity-[0.03]">
              <div className="w-full h-[1px] bg-neon-cyan animate-[scan-line_4s_linear_infinite]" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  const reduce = useReducedMotion();

  return (
    <section id="about" className="py-24 md:py-32 bg-dark-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: About text */}
          <div>
            <motion.h2
              initial={reduce ? {} : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5 }}
              className="text-3xl md:text-4xl font-bold text-white mb-6"
            >
              {ABOUT.headline}
            </motion.h2>
            <motion.p
              initial={reduce ? {} : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-gray-400 leading-relaxed mb-6"
            >
              {ABOUT.body}
            </motion.p>
            <motion.div
              initial={reduce ? {} : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="border-l-2 border-neon-cyan pl-4 py-1"
            >
              <p className="text-sm text-gray-300 font-mono leading-relaxed">
                {ABOUT.highlight}
              </p>
            </motion.div>
          </div>

          {/* Right: Stats grid */}
          <div className="grid grid-cols-2 gap-4">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={reduce ? {} : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group bg-dark-700/50 border border-white/[0.04] rounded-xl p-6 hover:border-neon-cyan/20 transition-all duration-300"
                style={{
                  animation: !reduce ? "pulse-glow 3s ease-in-out infinite" : "none",
                  animationDelay: `${i * 0.6}s`,
                }}
              >
                <div className="text-3xl md:text-4xl font-bold font-mono text-neon-cyan group-hover:text-neon-green transition-colors mb-2">
                  {stat.value}
                </div>
                <div className="text-xs text-gray-500 font-mono uppercase tracking-wide">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TechStackSection() {
  const reduce = useReducedMotion();

  return (
    <section id="stack" className="py-24 md:py-32 bg-dark-900">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          initial={reduce ? {} : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold text-white mb-4 text-center"
        >
          Toolchain
        </motion.h2>
        <motion.p
          initial={reduce ? {} : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="text-gray-500 text-sm font-mono text-center mb-12"
        >
          The tools I reach for daily
        </motion.p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
          {TECH_STACK.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={reduce ? {} : { opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="group flex flex-col items-center gap-3 bg-dark-700/40 border border-white/[0.03] rounded-xl p-5 hover:border-neon-cyan/25 transition-all duration-300 text-gray-400 hover:text-neon-cyan"
              style={{
                animation: !reduce
                  ? `pulse-glow 3s ease-in-out infinite`
                  : "none",
                animationDelay: `${i * 0.35}s`,
              }}
            >
              <TechIcon name={tech.name} />
              <span className="text-xs font-mono text-center">{tech.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  const reduce = useReducedMotion();

  return (
    <section id="work" className="py-24 md:py-32 bg-dark-800">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          initial={reduce ? {} : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold text-white mb-4"
        >
          Selected work
        </motion.h2>
        <motion.p
          initial={reduce ? {} : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="text-gray-500 text-sm font-mono mb-12"
        >
          Recent engagements
        </motion.p>

        <div className="space-y-8">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.title}
              initial={reduce ? {} : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative bg-dark-700/30 border border-white/[0.04] rounded-xl overflow-hidden hover:border-neon-cyan/15 transition-all duration-300"
            >
              <div className="p-6 md:p-8 grid md:grid-cols-[1fr_2fr] gap-6 md:gap-10 items-start">
                {/* Left: Meta */}
                <div className="flex flex-col gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-neon-cyan">
                    {project.category}
                  </span>
                  <h3 className="text-xl font-bold text-white group-hover:text-neon-cyan transition-colors">
                    {project.title}
                  </h3>
                  <span className="font-mono text-xs text-gray-600">{project.timeline}</span>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/15"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right: Description + Metrics */}
                <div className="flex flex-col gap-4">
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {project.description}
                  </p>
                  <div className="font-mono text-xs text-neon-green bg-neon-green/5 border border-neon-green/10 rounded-lg px-4 py-3">
                    {project.metrics}
                  </div>
                </div>
              </div>

              {/* Decorative geometric pattern */}
              <div className="absolute -right-12 -top-12 w-48 h-48 opacity-[0.03] pointer-events-none">
                <svg viewBox="0 0 200 200" className="w-full h-full">
                  <pattern id={`grid-${i}`} width="20" height="20" patternUnits="userSpaceOnUse">
                    <circle cx="10" cy="10" r="1.5" fill="currentColor" className="text-neon-cyan" />
                  </pattern>
                  <rect width="200" height="200" fill={`url(#grid-${i})`} />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const reduce = useReducedMotion();

  return (
    <section className="py-24 md:py-32 bg-dark-900">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          initial={reduce ? {} : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold text-white mb-12"
        >
          What clients say
        </motion.h2>

        <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 -mx-6 px-6 [&::-webkit-scrollbar]:hidden">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              initial={reduce ? {} : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="snap-start shrink-0 w-[85vw] max-w-[420px] bg-dark-700/40 border border-white/[0.04] rounded-xl p-6 flex flex-col gap-4 hover:border-neon-cyan/15 transition-all duration-300"
            >
              <div className="flex gap-1 text-neon-cyan/60">
                {[...Array(5)].map((_, j) => (
                  <svg key={j} viewBox="0 0 12 12" className="w-3 h-3 fill-current">
                    <polygon points="6,0 7.5,4.5 12,4.5 8.5,7.5 9.5,12 6,9 2.5,12 3.5,7.5 0,4.5 4.5,4.5" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-300 text-sm leading-relaxed flex-1">{t.quote}</p>
              <div>
                <div className="text-white text-sm font-semibold">{t.name}</div>
                <div className="text-gray-500 text-xs font-mono">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const reduce = useReducedMotion();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("All fields are required");
      return;
    }
    setSending(true);
    // Simulate send
    await new Promise((r) => setTimeout(r, 1200));
    toast.success("Message sent. Alex will respond within 24 hours.");
    setForm({ name: "", email: "", message: "" });
    setSending(false);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-dark-800">
      <div className="max-w-3xl mx-auto px-6">
        <motion.h2
          initial={reduce ? {} : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold text-white mb-3"
        >
          {CONTACT.headline}
        </motion.h2>
        <motion.p
          initial={reduce ? {} : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="text-gray-500 text-sm font-mono mb-10"
        >
          {CONTACT.subtext}
        </motion.p>

        <motion.form
          initial={reduce ? {} : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          onSubmit={handleSubmit}
          className="bg-dark-700/40 border border-white/[0.04] rounded-xl p-6 md:p-8"
        >
          {/* Terminal prompt header */}
          <div className="flex items-center gap-2 mb-6 font-mono text-sm text-gray-500">
            <Terminal className="w-4 h-4 text-neon-cyan" />
            <span className="text-neon-cyan">$</span>
            <span>ssh contact@vossops.dev</span>
          </div>

          <div className="space-y-5">
            <div>
              <label htmlFor="name" className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">
                Identifier
              </label>
              <input
                id="name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-dark-900 border border-white/[0.06] rounded-lg px-4 py-3 text-sm text-white font-mono placeholder:text-gray-600 focus:outline-none focus:border-neon-cyan/40 transition-colors"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">
                Return address
              </label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-dark-900 border border-white/[0.06] rounded-lg px-4 py-3 text-sm text-white font-mono placeholder:text-gray-600 focus:outline-none focus:border-neon-cyan/40 transition-colors"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">
                Payload
              </label>
              <textarea
                id="message"
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-dark-900 border border-white/[0.06] rounded-lg px-4 py-3 text-sm text-white font-mono placeholder:text-gray-600 focus:outline-none focus:border-neon-cyan/40 transition-colors resize-none"
                placeholder="Tell me about your infrastructure..."
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={sending}
            className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-neon-cyan text-dark-900 font-mono text-sm font-semibold rounded-full hover:bg-neon-green transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {sending ? "Transmitting..." : CONTACT.cta}
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-10 bg-dark-900 border-t border-white/[0.03]">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-gray-600 font-mono">{FOOTER.copy}</p>
        <div className="flex items-center gap-5">
          <a
            href={BRAND.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-neon-cyan transition-colors"
            aria-label="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={BRAND.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-neon-cyan transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${BRAND.email}`}
            className="text-gray-500 hover:text-neon-cyan transition-colors"
            aria-label="Email"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}

function VideoModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const reduce = useReducedMotion();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-6"
          onClick={onClose}
        >
          <motion.div
            initial={reduce ? {} : { scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="relative bg-dark-800 border border-white/[0.06] rounded-xl overflow-hidden max-w-3xl w-full aspect-video"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mock video player */}
            <div className="absolute inset-0 flex items-center justify-center bg-dark-900">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-neon-cyan/10 border border-neon-cyan/30 flex items-center justify-center">
                  <Play className="w-6 h-6 text-neon-cyan ml-1" />
                </div>
                <p className="text-xs font-mono text-gray-500">
                  Kubernetes cluster upgrade simulation
                </p>
                <p className="text-[10px] font-mono text-gray-600 mt-1">
                  Demo video placeholder
                </p>
              </div>
            </div>
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-dark-900/80 text-gray-400 hover:text-white transition-colors"
              aria-label="Close video"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ============================================================
// APP ROOT
// ============================================================

export default function App() {
  const reduce = useReducedMotion() ?? false;
  const { springX, springY, dotScale } = useCustomCursor(reduce);
  const typedCmd = useTypewriter(
    TERMINAL_COMMANDS.map((tc) => tc.cmd),
    45,
    2500
  );
  const [mobileOpen, setMobileOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <div className="min-h-screen bg-dark-900 text-white font-sans selection:bg-neon-cyan/20 selection:text-neon-cyan">
      {/* Custom cursor */}
      <Cursor springX={springX} springY={springY} dotScale={dotScale} reduce={reduce} />

      {/* Navbar */}
      <Navbar mobileOpen={mobileOpen} toggleMobile={() => setMobileOpen(!mobileOpen)} />

      {/* Hero */}
      <HeroSection typedCmd={typedCmd} />

      {/* Watch demo CTA strip */}
      <div className="bg-dark-700/30 border-y border-white/[0.03]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-center">
          <button
            onClick={() => setVideoOpen(true)}
            className="inline-flex items-center gap-2 text-sm font-mono text-gray-400 hover:text-neon-cyan transition-colors"
          >
            <Play className="w-4 h-4" />
            Watch a live cluster upgrade demo
          </button>
        </div>
      </div>

      {/* About + Stats */}
      <AboutSection />

      {/* Tech Stack */}
      <TechStackSection />

      {/* Projects */}
      <ProjectsSection />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Contact */}
      <ContactSection />

      {/* Footer */}
      <Footer />

      {/* Video Modal */}
      <VideoModal open={videoOpen} onClose={() => setVideoOpen(false)} />
    </div>
  );
}
