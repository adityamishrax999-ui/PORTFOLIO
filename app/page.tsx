"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import Lenis from "lenis";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lottie from "lottie-react";
import {
  ArrowUp,
  Award,
  BrainCircuit,
  Code2,
  Github,
  GraduationCap,
  Cloud,
  CodeXml,
  Infinity as InfinityIcon,
  Mail,
  MonitorUp,
  Moon,
  Music2,
  Send,
  Sparkles,
  Sun,
  Trophy,
  Zap
} from "lucide-react";
import { FaNodeJs, FaPython, FaGitAlt } from "react-icons/fa";
import { SiMongodb } from "react-icons/si";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

const name = "Aditya";

const projects = [
  {
    title: "Neural Notes",
    category: "AI Study Platform",
    description: "Summarizes lectures, generates flashcards, and maps weak topics from revision history.",
    accent: "#48f4ff",
    previewHref: "/projects/neural-notes",
     image: "/qqq.png"
  },
  {
    title: "SHOPKRO",
    category: "QUICK COMMERCE App",
    description: "A quick commerce Application that connect Local Shop To your house.",
    accent: "#9c7dff",
     githubHref: "https://github.com/adityamishrax999-ui/SHOPKROO.git",
     image: "/shopkro.png"
  },
  {
    title: "NETRA",
    category: "AI SENSOR",
    description: "Detect Objects.",
    accent: "#ff4fd8",
     image: "/qqq.png"
  }
];

const skills = [
  { label: "AWS", value: 92, icon: Cloud },
  { label: "Vibe Coding", value: 88, icon: InfinityIcon },
  { label: "HTML", value: 84, icon: CodeXml },
  { label: "Node.js", value: 82, icon: FaNodeJs },
  { label: "Python", value: 86, icon: FaPython },
  { label: "AI APIs", value: 78, icon: BrainCircuit },
  { label: "Anaconda", value: 90, icon: Code2 },
  { label: "MongoDB", value: 76, icon: SiMongodb },
  { label: "Git", value: 85, icon: FaGitAlt }
];

const milestones = [
  "Created SHOPKRO, a quick commerce website designed for fast and seamless online shopping.",
  "Researched and authored a paper on Advancement of Artificial Intelligence and Machine Learning in AI/ML.",
  "Built strong, polished, and creative websites with modern user experiences.",
  "Maintained a strong computer science foundation in Python, Data Science, and Data Analytics."
];

const lottiePulse = {
  v: "5.8.1",
  fr: 45,
  ip: 0,
  op: 90,
  w: 220,
  h: 220,
  nm: "Orb",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "Pulse",
      sr: 1,
      ks: {
        o: { a: 1, k: [{ t: 0, s: [40] }, { t: 45, s: [95] }, { t: 90, s: [40] }] },
        r: { a: 1, k: [{ t: 0, s: [0] }, { t: 90, s: [360] }] },
        p: { a: 0, k: [110, 110, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 1, k: [{ t: 0, s: [80, 80, 100] }, { t: 45, s: [130, 130, 100] }, { t: 90, s: [80, 80, 100] }] }
      },
      shapes: [
        {
          ty: "gr",
          it: [
            { ty: "el", p: { a: 0, k: [0, 0] }, s: { a: 0, k: [120, 120] } },
            { ty: "st", c: { a: 0, k: [0.28, 0.96, 1, 1] }, o: { a: 0, k: 100 }, w: { a: 0, k: 3 } },
            { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } }
          ]
        }
      ],
      ip: 0,
      op: 90,
      st: 0,
      bm: 0
    }
  ]
};

function Crystal({ entered, burst }: { entered: boolean; burst: boolean }) {
  const mesh = useRef<THREE.Mesh>(null);
  const inner = useRef<THREE.Mesh>(null);

  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime();
    if (mesh.current) {
      mesh.current.rotation.x = Math.sin(t * 0.38) * 0.22 + pointer.y * 0.16;
      mesh.current.rotation.y = t * 0.28 + pointer.x * 0.18;
      mesh.current.position.y = Math.sin(t * 1.3) * 0.18;
      const scale = burst ? 1.35 + Math.sin(t * 14) * 0.04 : 1;
      mesh.current.scale.setScalar(scale);
    }
    if (inner.current) {
      inner.current.rotation.y = -t * 0.5;
      inner.current.scale.setScalar(entered ? 5.2 : 0.58 + Math.sin(t * 2) * 0.04);
    }
  });

  return (
    <group>
      <mesh ref={mesh} castShadow>
        <icosahedronGeometry args={[1.45, 2]} />
        <meshPhysicalMaterial
          color="#9c7dff"
          emissive="#48f4ff"
          emissiveIntensity={burst ? 1.2 : 0.55}
          metalness={0.18}
          roughness={0.08}
          transmission={0.56}
          thickness={0.9}
          transparent
          opacity={0.72}
        />
      </mesh>
      <mesh ref={inner}>
        <sphereGeometry args={[1, 48, 48]} />
        <meshBasicMaterial color="#48f4ff" transparent opacity={entered ? 0.2 : 0.16} />
      </mesh>
    </group>
  );
}

function WelcomeScene({ entered, burst }: { entered: boolean; burst: boolean }) {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 48 }} shadows>
      <Suspense fallback={null}>
        <ambientLight intensity={0.7} />
        <pointLight position={[3, 4, 4]} intensity={30} color="#48f4ff" castShadow />
        <pointLight position={[-4, -2, 3]} intensity={18} color="#ff4fd8" />
        <Crystal entered={entered} burst={burst} />
      </Suspense>
    </Canvas>
  );
}

function MouseAura() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 260, damping: 32 });
  const smoothY = useSpring(y, { stiffness: 260, damping: 32 });

  useEffect(() => {
    const move = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-50 hidden h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan/70 mix-blend-screen shadow-neon md:block"
      style={{ x: smoothX, y: smoothY }}
    />
  );
}

function AmbientField() {
  return (
    <div className="ambient-field" aria-hidden="true">
      <div className="aurora aurora-a" />
      <div className="aurora aurora-b" />
      <div className="aurora aurora-c" />
      <div className="light-ray ray-a" />
      <div className="light-ray ray-b" />
      {Array.from({ length: 46 }).map((_, index) => (
        <span key={index} className="star" style={{ "--i": index } as React.CSSProperties} />
      ))}
    </div>
  );
}

function WelcomeExperience({ onEnter }: { onEnter: () => void }) {
  const [burst, setBurst] = useState(false);
  const [entered, setEntered] = useState(false);
  const [hovering, setHovering] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useTransform(my, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(mx, [-0.5, 0.5], [-10, 10]);

  const letters = "WELCOME".split("");

  const handleMove = (event: React.PointerEvent<HTMLElement>) => {
    mx.set(event.clientX / window.innerWidth - 0.5);
    my.set(event.clientY / window.innerHeight - 0.5);
  };

  const enter = () => {
    setBurst(true);
    setEntered(true);
    window.setTimeout(onEnter, 2300);
  };

  return (
    <motion.section
      className="fixed inset-0 z-40 grid min-h-screen cursor-none place-items-center overflow-hidden bg-void text-ink"
      onPointerMove={handleMove}
      exit={{ opacity: 0, filter: "blur(30px)", scale: 1.08 }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <AmbientField />
      <motion.div
        className="welcome-camera relative grid place-items-center px-6 text-center"
        style={{ rotateX, rotateY }}
        animate={entered ? { scale: 8, opacity: 0, filter: "blur(16px)" } : { scale: 1 }}
        transition={{ duration: 2.2, ease: [0.77, 0, 0.18, 1] }}
      >
        <div className="pointer-events-none absolute inset-[-20vh] rounded-full bg-cyan/10 blur-3xl" />
        <button
          className="group relative h-[min(58vw,430px)] w-[min(58vw,430px)] cursor-none touch-manipulation rounded-full border-0 bg-transparent p-0"
          onClick={enter}
          onMouseEnter={() => {
            setHovering(true);
            setBurst(true);
            window.setTimeout(() => setBurst(false), 460);
          }}
          onMouseLeave={() => setHovering(false)}
          aria-label="Click to enter portfolio"
        >
          <span className="portal-ring" />
          <span className="absolute inset-0 rounded-full bg-white/5 shadow-violet backdrop-blur-xl transition duration-500 group-hover:bg-cyan/10" />
          <span className="absolute inset-[7%]">
            <WelcomeScene entered={entered} burst={burst || hovering} />
          </span>
          {burst && (
            <span className="particle-burst" aria-hidden="true">
              {Array.from({ length: 18 }).map((_, index) => (
                <i key={index} style={{ "--p": index } as React.CSSProperties} />
              ))}
            </span>
          )}
        </button>

        <div className="relative -mt-4 space-y-4">
          <h1 className="font-display text-[clamp(3rem,11vw,8.5rem)] font-semibold leading-none tracking-normal">
            {letters.map((letter, index) => (
              <motion.span
                key={letter + index}
                className="inline-block"
                initial={{ y: 80, opacity: 0, rotateX: -90 }}
                animate={{ y: 0, opacity: 1, rotateX: 0 }}
                transition={{ delay: 0.45 + index * 0.065, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                {letter}
              </motion.span>
            ))}
          </h1>
          <motion.p
            className="text-base uppercase tracking-[0.32em] text-cyan/90 sm:text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.15 }}
          >
            Design. Develop. Create.
          </motion.p>
          <motion.p
            className="mx-auto w-fit rounded-full border border-white/15 bg-white/10 px-5 py-2 text-sm text-white/74 backdrop-blur-xl"
            animate={{ opacity: [0.55, 1, 0.55], y: [0, -4, 0] }}
            transition={{ duration: 2.4, repeat: Infinity }}
          >
            Click to Enter
          </motion.p>
        </div>
      </motion.div>
      <motion.div
        className="flash"
        animate={entered ? { opacity: [0, 1, 0] } : { opacity: 0 }}
        transition={{ duration: 1.5, times: [0, 0.42, 1] }}
      />
    </motion.section>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="reveal-section relative mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
      <p className="mb-3 flex items-center gap-2 text-sm uppercase tracking-[0.28em] text-cyan/80">
        <Sparkles className="h-4 w-4" /> {title}
      </p>
      {children}
    </section>
  );
}

function SkillCard({ skill }: { skill: (typeof skills)[number] }) {
  const Icon = skill.icon;
  return (
    <motion.article
      className="tilt-card group relative overflow-hidden rounded-[8px] border border-white/12 bg-white/[0.065] p-5 backdrop-blur-xl"
      whileHover={{ y: -8, scale: 1.02, rotateX: 4, rotateY: -5 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
    >
      <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100" style={{ background: `radial-gradient(circle at 30% 20%, rgba(72,244,255,.2), transparent 45%)` }} />
      <div className="relative flex items-center justify-between gap-5">
        <div>
          <Icon className="mb-6 h-8 w-8 text-cyan" />
          <h3 className="font-display text-xl font-semibold">{skill.label}</h3>
        </div>
        <div className="progress-ring" style={{ "--value": `${skill.value * 3.6}deg` } as React.CSSProperties}>
          <span>{skill.value}</span>
        </div>
      </div>
    </motion.article>
  );
}

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return (
    <motion.article
      className="group relative min-h-[390px] overflow-hidden rounded-[8px] border border-white/12 bg-white/[0.06] p-5 backdrop-blur-xl"
      whileHover={{ y: -10, rotateX: 3, rotateY: 4 }}
      transition={{ type: "spring", stiffness: 240, damping: 20 }}
    >
      <div className="animated-border" style={{ "--accent": project.accent } as React.CSSProperties} />
      <div
        className="project-visual mb-8 h-44 rounded-[8px] border border-white/10"
        style={{ "--accent": project.accent } as React.CSSProperties}
      >
        <Image
  src={project.image}
  alt={project.title}
  fill
  className="object-cover rounded-[8px]"
/>
<div
  className="project-visual relative mb-8 h-44 overflow-hidden rounded-[8px] border border-white/10"
  style={{ "--accent": project.accent } as React.CSSProperties}
></div>
      </div>
      <p className="text-sm uppercase tracking-[0.24em] text-cyan/75">{project.category}</p>
      <h3 className="mt-3 font-display text-3xl font-semibold">{project.title}</h3>
      <p className="mt-4 text-sm leading-7 text-white/66">{project.description}</p>
      <div className="project-actions mt-8 flex translate-y-5 gap-3 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
        <a href={project.previewHref ?? "#"} className="magnetic inline-flex items-center gap-2 rounded-full bg-cyan px-4 py-2 text-sm font-semibold text-void">
          <Zap className="h-4 w-4" /> Live Preview
        </a>
        <a
    href={project.githubHref ?? "#"}
    target="_blank"
    rel="noopener noreferrer"
    className="magnetic inline-flex items-center gap-2 rounded-full ..."
>
    <Github className="h-4 w-4" />
    GitHub
</a>
      </div>
    </motion.article>
  );
}

function MainPortfolio() {
  const [dark, setDark] = useState(true);
  const [music, setMusic] = useState(false);
  const typedWords = useMemo(() => ["Computer Application Student", "Full Stack Developer", "AI Enthusiast"], []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ lerp: 0.08, wheelMultiplier: 0.9 });
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".reveal-section").forEach((section) => {
        gsap.fromTo(
          section,
          { opacity: 0, y: 70, filter: "blur(18px)" },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: section, start: "top 78%" }
          }
        );
      });
    });

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      ctx.revert();
    };
  }, []);

  return (
    <main className={dark ? "site-shell dark" : "site-shell light"}>
      <AmbientField />
      <MouseAura />
      <nav className="fixed left-1/2 top-4 z-30 flex w-[min(94vw,920px)] -translate-x-1/2 items-center justify-between rounded-full border border-white/10 bg-black/35 px-4 py-3 backdrop-blur-2xl">
        <a href="#hero" className="font-display text-sm font-semibold text-white">
          {name}.dev
        </a>
        <div className="hidden gap-5 text-sm text-white/66 md:flex">
          {["About", "Skills", "Projects", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="transition hover:text-cyan">
              {item}
            </a>
          ))}
        </div>
        <div className="flex gap-2">
          <button className="icon-btn" onClick={() => setMusic((value) => !value)} aria-label="Toggle ambient music">
            <Music2 className={music ? "text-cyan" : ""} />
          </button>
          <button className="icon-btn" onClick={() => setDark((value) => !value)} aria-label="Toggle theme">
            {dark ? <Moon /> : <Sun />}
          </button>
        </div>
      </nav>

      <section id="hero" className="relative grid min-h-screen place-items-center overflow-hidden px-5 pt-24">
        <div className="hero-grid absolute inset-0 opacity-50" />
        <motion.div
          className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.08fr_.92fr]"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <div>
            <h1 className="font-display text-[clamp(3.4rem,9vw,8.5rem)] font-semibold leading-[0.92]">
              Hi,
              <br />
              I&apos;m <span className="text-gradient">{name}</span>
            </h1>
            <div className="typing mt-7 h-12 font-display text-2xl text-white/86 sm:text-4xl">
              {typedWords.map((word, index) => (
                <span key={word} style={{ "--word": index } as React.CSSProperties}>
                  {word}
                </span>
              ))}
            </div>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-white/68">
              I build precise, expressive digital products with modern web engineering, AI workflows, and a strong computer science core.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#projects" className="magnetic rounded-full bg-white px-6 py-3 font-semibold text-void shadow-neon">
                View Projects
              </a>
              <a href="#contact" className="magnetic rounded-full border border-white/15 px-6 py-3 font-semibold text-white/86">
                Contact Me
              </a>
            </div>
          </div>
          <div className="relative min-h-[520px]">
            <div className="absolute inset-0 rounded-full bg-cyan/20 blur-3xl" />
            <div className="relative h-[520px] overflow-hidden rounded-[8px] border border-white/12 bg-white/[0.06] backdrop-blur-xl">
              <Canvas camera={{ position: [0, 0, 6], fov: 50 }}>
                <Suspense fallback={null}>
                  <ambientLight intensity={0.8} />
                  <pointLight position={[4, 4, 4]} intensity={28} color="#48f4ff" />
                  <pointLight position={[-3, -2, 4]} intensity={18} color="#ff4fd8" />
                  <Crystal entered={false} burst={false} />
                </Suspense>
              </Canvas>
            </div>
            <div className="absolute bottom-8 left-8 right-8 rounded-[8px] border border-white/12 bg-black/40 p-4 backdrop-blur-xl">
              <div className="flex items-center gap-4">
                <Lottie animationData={lottiePulse} loop className="h-16 w-16" />
                <div>
                  <p className="font-display text-xl">Currently crafting</p>
                  <p className="text-sm text-white/62">AI-first interfaces, club tools, and fast web apps.</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <Section id="about" title="About Me">
        <div className="grid items-center gap-8 lg:grid-cols-[.82fr_1.18fr]">
          <div className="portrait-panel relative min-h-[500px] overflow-hidden rounded-[8px] border border-white/12 bg-white/[0.06] p-6 backdrop-blur-xl">
            <div className="portrait-glow" />
            <div className="portrait-frame">
              <Image
                src="/aditya.jpeg"
                alt="Portrait of Aditya"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-contain object-center p-4"
                priority
              />
              <div className="portrait-scan" />
            </div>
            <div className="portrait-badge">
              <BrainCircuit className="h-5 w-5 text-cyan" />
              <span>CA Student</span>
            </div>
          </div>
          <div className="glass-panel">
            <h2 className="font-display text-4xl font-semibold sm:text-6xl">I turn ideas into fast, memorable products.</h2>
            <p className="mt-6 text-lg leading-8 text-white/68">
              I&apos;m a Computer Application student focused on full-stack engineering, intelligent interfaces, and product polish. I care about clean architecture, tasteful animation, and experiences that feel effortless.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {["DSA", "Web Systems", "AI Workflows"].map((item) => (
                <div key={item} className="rounded-[8px] border border-white/10 bg-black/22 p-4 text-white/80">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section id="skills" title="Skills">
        <h2 className="mb-10 font-display text-4xl font-semibold sm:text-6xl">A modern stack with production instincts.</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill) => (
            <SkillCard key={skill.label} skill={skill} />
          ))}
        </div>
      </Section>

      <Section id="projects" title="Projects">
        <h2 className="mb-10 font-display text-4xl font-semibold sm:text-6xl">Selected builds with cinematic polish.</h2>
        <div className="grid gap-5 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </Section>

      <Section id="achievements" title="Achievements">
        <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
          <h2 className="font-display text-4xl font-semibold sm:text-6xl">Momentum, milestones, and proof of work.</h2>
          <div className="timeline">
            {milestones.map((milestone, index) => (
              <div key={milestone} className="timeline-item">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{milestone}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="education" title="Education">
        <div className="glass-panel grid gap-8 lg:grid-cols-[.5fr_1fr]">
          <GraduationCap className="h-24 w-24 text-cyan" />
          <div>
            <h2 className="font-display text-4xl font-semibold">B.Sc. (Computer Application)</h2>
            <p className="mt-4 text-lg leading-8 text-white/66">
              Building a strong foundation in algorithms, software engineering, databases, operating systems, and applied AI while shipping practical projects outside the classroom.
            </p>
          </div>
        </div>
      </Section>

      <Section id="contact" title="Contact">
        <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <h2 className="font-display text-4xl font-semibold sm:text-6xl">Let&apos;s build something bright.</h2>
            <p className="mt-6 text-lg leading-8 text-white/68">
              Available for tech club projects, hackathons, internships, and collaborative product experiments.
            </p>
            <div className="mt-8 flex gap-4 text-white/70">
              <Award /> <Trophy /> <Code2 /> <Mail />
            </div>
          </div>
          <form className="glass-panel space-y-4" onSubmit={(event) => event.preventDefault()}>
            <input aria-label="Name" placeholder="Name" />
            <input aria-label="Email" placeholder="Email" type="email" />
            <textarea aria-label="Message" placeholder="Tell me about the idea" rows={5} />
            <button className="magnetic flex w-full items-center justify-center gap-2 rounded-full bg-cyan px-6 py-4 font-semibold text-void shadow-neon">
              <Send className="h-5 w-5" /> Send Message
            </button>
          </form>
        </div>
      </Section>

      <footer className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-5 pb-10 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 {name}. Designed for the digital universe.</p>
        <a href="#hero" className="inline-flex items-center gap-2 text-cyan">
          <ArrowUp className="h-4 w-4" /> Back to top
        </a>
      </footer>
    </main>
  );
}

export default function Page() {
  const [entered, setEntered] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 950);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            className="fixed inset-0 z-[60] grid place-items-center bg-void text-cyan"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
          >
            <motion.div
              className="h-16 w-16 rounded-full border-2 border-cyan/25 border-t-cyan"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>{!entered && !loading && <WelcomeExperience onEnter={() => setEntered(true)} />}</AnimatePresence>
      {entered && <MainPortfolio />}
    </>
  );
}
