import { useState, useEffect, useRef } from "react";
import portraitImage from "@/imports/WhatsApp_Image_2026-08-29_at_12.10.28_AM-removebg-preview.png";
import photo1 from "@/imports/WhatsApp_Image_2026-08-29_at_12.27.41_AM.jpeg";
import photo2 from "@/imports/WhatsApp_Image_2026-08-29_at_12.28.38_AM.jpeg";
import photo3 from "@/imports/WhatsApp_Image_2026-08-29_at_12.28.37_AM.jpeg";
import photo4 from "@/imports/WhatsApp_Image_2026-08-29_at_12.27.42_AM.jpeg";
import photo5 from "@/imports/WhatsApp_Image_2026-08-29_at_12.27.41_AM__1_.jpeg";
import photo6 from "@/imports/WhatsApp_Image_2026-08-29_at_12.27.41_AM__2_.jpeg";
import reelVideo from "@/imports/VID_20251210_184410.mp4";

const photoGrid = [
  { src: photo2, alt: "Basketball court with Himalayan mountains backdrop", label: "Court & Peaks", location: "Himalayas" },
  { src: photo3, alt: "Kaal Bhairav deity at Kathmandu festival", label: "Kaal Bhairav", location: "Kathmandu, Nepal" },
  { src: photo4, alt: "Swayambhunath stupa with prayer flags at sunrise", label: "Swayambhunath", location: "Kathmandu, Nepal" },
  { src: photo6, alt: "Mysore Palace ornate arched corridor", label: "Palace Corridor", location: "Mysore, India" },
  { src: photo5, alt: "Dance performance with colorful stage lights", label: "Stage Light", location: "Cultural Event" },
  { src: photo1, alt: "Library interior with symmetrical perspective", label: "The Library", location: "Christ University" },
];

const disciplines = [
  { num: "01", title: "AI / ML Engineering", sub: "Aspiring Engineer" },
  { num: "02", title: "Photography", sub: "Landscape & Street" },
  { num: "03", title: "Basketball", sub: "Court & Community" },
  { num: "04", title: "BCA Studies", sub: "Christ University" },
];

const skills = [
  { label: "Python", level: 82 },
  { label: "React", level: 70 },
  { label: "HTML & CSS", level: 85 },
  { label: "C", level: 55 },
  { label: "Machine Learning", level: 48 },
];

const projects = [
  {
    num: "01",
    name: "FitTrack",
    emoji: "🏋️",
    status: "In Progress",
    desc: "A fitness tracking web app built in React. Log workouts, track progress, and stay consistent — combining my love for code and sport.",
    tags: ["React", "HTML & CSS", "JavaScript", "Python"],
    link: null,
    highlight: false,
  },
  {
    num: "02",
    name: "MedBro",
    emoji: "🩺",
    status: "Collaborating",
    desc: "Contributing to MedBro — a healthcare platform making medical information more accessible. Working on frontend and UI across their web presence.",
    tags: ["React", "Frontend", "Healthcare"],
    link: "https://medbro.in",
    highlight: true,
  },
];

function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function SkillBar({ label, level, delay }: { label: string; level: number; delay: number }) {
  const { ref, inView } = useInView(0.3);
  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="font-semibold text-white">{label}</span>
        <span style={{ color: "#e91e8c" }} className="font-bold">{level}%</span>
      </div>
      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{
            width: inView ? `${level}%` : "0%",
            transition: `width 1.2s ease ${delay}ms`,
            background: "linear-gradient(90deg, #e91e8c, #ff7ac6)",
          }}
        />
      </div>
    </div>
  );
}

export default function App() {
  const [activeNav, setActiveNav] = useState("Home");
  const [scrolled, setScrolled] = useState(false);
  const [hoveredPhoto, setHoveredPhoto] = useState<number | null>(null);
  const [photoReady, setPhotoReady] = useState(false);

  const aboutPhotoRef = useRef<HTMLDivElement>(null);
  const [aboutInView, setAboutInView] = useState(false);

  // trigger hero photo pop-in after short delay on mount
  useEffect(() => {
    const t = setTimeout(() => setPhotoReady(true), 300);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setAboutInView(true); },
      { threshold: 0.25 }
    );
    if (aboutPhotoRef.current) obs.observe(aboutPhotoRef.current);
    return () => obs.disconnect();
  }, []);

  const scrollTo = (id: string, label: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActiveNav(label);
  };

  return (
    <div style={{ fontFamily: "'Outfit', sans-serif" }} className="min-h-full bg-[#0a0a0a] text-white overflow-x-hidden">

      {/* ── GLOBAL KEYFRAMES ── */}
      <style>{`
        @keyframes ticker { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes popIn {
          0%   { transform: scale(0.55) translateY(60px); opacity: 0; }
          70%  { transform: scale(1.04) translateY(-8px); opacity: 1; }
          100% { transform: scale(1) translateY(0); opacity: 1; }
        }
        @keyframes fadeUp {
          from { transform: translateY(30px); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }
        .num-glow:hover {
          color: #ff2d9b !important;
          text-shadow: 0 0 12px #e91e8c, 0 0 30px #e91e8c88;
        }
        .discipline-card:hover .num-glow {
          color: #ff2d9b !important;
          text-shadow: 0 0 12px #e91e8c, 0 0 30px #e91e8c88;
        }
      `}</style>

      {/* NAV */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/5" : "bg-transparent"}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="text-lg font-black tracking-tight cursor-pointer" style={{ color: "#e91e8c" }} onClick={() => scrollTo("home", "Home")}>
            Shruti.
          </span>
          <div className="hidden md:flex items-center gap-8">
            {[
              { label: "Home", id: "home" },
              { label: "About", id: "about" },
              { label: "Work", id: "work" },
              { label: "Photography", id: "photography" },
              { label: "Contact", id: "contact" },
            ].map((item) => (
              <button key={item.id} onClick={() => scrollTo(item.id, item.label)}
                className={`text-sm font-medium transition-colors ${activeNav === item.label ? "text-white" : "text-white/40 hover:text-white/80"}`}>
                {item.label}
              </button>
            ))}
          </div>
          <button onClick={() => scrollTo("contact", "Contact")}
            className="flex items-center gap-2 px-5 py-2 rounded-full text-sm font-bold transition-all hover:scale-105"
            style={{ backgroundColor: "#e91e8c", color: "#fff", boxShadow: "0 0 20px rgba(233,30,140,0.35)" }}>
            Say Hello
            <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-xs">→</span>
          </button>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section id="home" className="relative min-h-screen overflow-hidden">
        {/* pink radial bg */}
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 55% 80% at 75% 60%, #b0125e 0%, #6a0038 30%, #1a000f 65%, #0a0a0a 100%)" }} />
        {/* grid */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)", backgroundSize: "60px 60px" }} />

        {/* ── PHOTO — right half, pop-in on mount ── */}
        <div
          className="absolute right-0 bottom-0 w-[44%] h-[90%] hidden md:flex items-end justify-center"
          style={{
            animation: photoReady ? "popIn 0.9s cubic-bezier(0.34,1.4,0.64,1) forwards" : "none",
            opacity: photoReady ? undefined : 0,
          }}
        >
          <img
            src={portraitImage}
            alt="Shruti Thapa"
            style={{
              height: "100%",
              width: "auto",
              maxWidth: "100%",
              objectFit: "contain",
              objectPosition: "bottom center",
              filter: "drop-shadow(0 0 60px rgba(233,30,140,0.45)) drop-shadow(0 20px 40px rgba(0,0,0,0.6))",
            }}
          />
        </div>

        {/* ── LEFT TEXT ── */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-36 pb-10 h-full flex flex-col justify-between min-h-screen">
          <div className="max-w-[54%] md:max-w-[50%]" style={{ animation: "fadeUp 0.7s ease 0.1s both" }}>
            <p className="text-white/55 text-base font-medium mb-2 tracking-wide">Hey, I&apos;m</p>
            <h1 className="text-6xl md:text-7xl lg:text-[6.5rem] font-black leading-none tracking-tight mb-4">
              Shruti<br />
              <span style={{ color: "#e91e8c" }}>Thapa</span>
            </h1>
            <p className="text-white/50 text-base font-medium mb-6 leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
              BCA · Christ University, Bangalore
            </p>
            <div className="border-l-2 pl-4 mb-10" style={{ borderColor: "#e91e8c" }}>
              <p className="text-white font-bold text-lg leading-snug mb-1">
                Code meets creativity.<br />Pixels meet purpose.
              </p>
              <p className="text-white/45 text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                From algorithms to aperture — I build systems and capture stories that matter.
              </p>
            </div>
          </div>

          {/* mobile photo */}
          <div className="md:hidden flex justify-center mb-6" style={{ animation: photoReady ? "popIn 0.9s cubic-bezier(0.34,1.4,0.64,1) 0.2s both" : "none" }}>
            <img src={portraitImage} alt="Shruti Thapa"
              className="h-56 object-contain object-bottom"
              style={{ filter: "drop-shadow(0 0 30px rgba(233,30,140,0.4))" }} />
          </div>

          {/* disciplines grid */}
          <div style={{ animation: "fadeUp 0.7s ease 0.4s both" }}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/8 rounded-2xl overflow-hidden">
              {disciplines.map((d) => (
                <div key={d.num} className="discipline-card bg-[#0a0a0a]/75 backdrop-blur-sm px-5 py-4 hover:bg-[#e91e8c]/10 transition-all cursor-default group">
                  <span className="num-glow text-xs font-black mb-1 block transition-all" style={{ color: "#e91e8c" }}>
                    #{d.num}
                  </span>
                  <p className="text-white font-semibold text-sm leading-tight">{d.title}</p>
                  <p className="text-white/40 text-xs mt-0.5">{d.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* scroll hint */}
        <div className="absolute bottom-6 left-8 flex items-center gap-3 opacity-35">
          <div className="w-px h-8 bg-white/40" />
          <span className="text-xs tracking-widest uppercase text-white/50 rotate-0">Scroll</span>
        </div>
      </section>

      {/* TICKER */}
      <div className="border-y border-white/10 py-5 overflow-hidden bg-[#0f0f0f]">
        <div className="flex gap-10 whitespace-nowrap" style={{ animation: "ticker 22s linear infinite" }}>
          {["Python","React","HTML & CSS","C Language","FitTrack","MedBro","Machine Learning","Photography","Basketball","Christ University","BCA 2025",
            "Python","React","HTML & CSS","C Language","FitTrack","MedBro","Machine Learning","Photography","Basketball","Christ University","BCA 2025",
          ].map((item, i) => (
            <span key={i} className="text-sm font-semibold"
              style={i % 5 === 0 ? { color: "#e91e8c" } : { color: "rgba(255,255,255,0.3)" }}>
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ── ABOUT ── */}
      <section id="about" className="py-28 max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-xs font-bold mb-4 tracking-widest uppercase" style={{ color: "#e91e8c" }}>About Me</p>
            <h2 className="text-4xl md:text-5xl font-black leading-tight mb-5">
              Building the Future,<br />One Model at a Time.
            </h2>
            <div className="w-10 h-1 rounded mb-6" style={{ backgroundColor: "#e91e8c" }} />
            <p className="text-white/60 text-base leading-relaxed mb-4" style={{ fontFamily: "'Inter',sans-serif" }}>
              I&apos;m Shruti Thapa, a first-year BCA student at Christ University, Bangalore. My world orbits around AI &amp; ML engineering —
              and I&apos;m actively contributing to{" "}
              <a href="https://medbro.in" target="_blank" rel="noreferrer" className="font-semibold underline underline-offset-2" style={{ color: "#e91e8c" }}>MedBro</a>{" "}
              while building <span className="text-white font-semibold">FitTrack</span> on the side.
            </p>
            <p className="text-white/50 text-base leading-relaxed mb-8" style={{ fontFamily: "'Inter',sans-serif" }}>
              When I&apos;m not writing code or chasing ML papers, I&apos;m framing landscapes through my camera lens or sprinting down a basketball court.
              Curiosity is my best algorithm.
            </p>
            <div className="space-y-4">
              {skills.map((s, i) => <SkillBar key={s.label} label={s.label} level={s.level} delay={i * 120} />)}
            </div>
          </div>

          {/* about photo pop-in */}
          <div
            ref={aboutPhotoRef}
            className="relative flex justify-center"
            style={{
              transform: aboutInView ? "scale(1) translateY(0)" : "scale(0.72) translateY(50px)",
              opacity: aboutInView ? 1 : 0,
              transition: "transform 0.85s cubic-bezier(0.34,1.56,0.64,1), opacity 0.6s ease",
            }}
          >
            <div className="relative rounded-3xl overflow-hidden w-full max-w-sm" style={{ aspectRatio: "3/4", background: "linear-gradient(135deg,#1a0010,#0a0a0a)" }}>
              <img src={portraitImage} alt="Shruti Thapa"
                className="w-full h-full"
                style={{ objectFit: "cover", objectPosition: "top center", filter: "drop-shadow(0 0 20px rgba(233,30,140,0.2))" }} />
              <div className="absolute bottom-0 left-0 right-0 h-1/3" style={{ background: "linear-gradient(to top, rgba(233,30,140,0.3) 0%, transparent 100%)" }} />
            </div>
            <div className="absolute -bottom-5 -left-4 px-5 py-3 rounded-2xl border border-white/10 backdrop-blur-md" style={{ background: "#0a0a0a", boxShadow: "0 0 30px rgba(233,30,140,0.2)" }}>
              <p className="text-xs text-white/50 mb-0.5">Currently building</p>
              <p className="text-white font-bold text-sm">FitTrack 🏋️</p>
            </div>
            <div className="absolute -top-4 -right-2 px-4 py-2 rounded-full text-xs font-bold" style={{ background: "#e91e8c", color: "#fff" }}>
              Christ University, BLR
            </div>
          </div>
        </div>

        {/* stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-20">
          {[
            { num: "1st", label: "Year BCA" },
            { num: "60+", label: "Photos Shot" },
            { num: "2", label: "Active Projects" },
            { num: "∞", label: "Curiosity" },
          ].map((s) => (
            <div key={s.label} className="border border-white/10 rounded-2xl p-6 hover:border-[#e91e8c]/50 hover:bg-[#e91e8c]/5 transition-all">
              <p className="text-4xl font-black mb-1" style={{ color: "#e91e8c" }}>{s.num}</p>
              <p className="text-white/50 text-sm font-medium">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── MY WORK ── */}
      <section id="work" className="pb-28 max-w-7xl mx-auto px-6">
        <p className="text-xs font-bold mb-3 tracking-widest uppercase" style={{ color: "#e91e8c" }}>My Work</p>
        <h2 className="text-4xl md:text-5xl font-black leading-tight mb-12">Projects I&apos;m Building</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p) => (
            <ProjectCard key={p.num} project={p} />
          ))}
        </div>
      </section>

      {/* ── PHOTOGRAPHY ── */}
      <section id="photography" className="pb-28">
        <div className="max-w-7xl mx-auto px-6 mb-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <p className="text-xs font-bold mb-3 tracking-widest uppercase" style={{ color: "#e91e8c" }}>Through My Lens</p>
              <h2 className="text-4xl md:text-5xl font-black leading-tight">My Photography</h2>
            </div>
            <p className="text-white/40 text-sm max-w-xs leading-relaxed">Hover to reveal color. Landscapes, light, and quiet moments.</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {photoGrid.map((photo, i) => (
            <PhotoCard key={i} photo={photo} index={i}
              hovered={hoveredPhoto === i}
              onEnter={() => setHoveredPhoto(i)}
              onLeave={() => setHoveredPhoto(null)} />
          ))}
        </div>

        {/* VIDEO REEL */}
        <div className="max-w-7xl mx-auto px-6 mt-6">
          <div className="relative rounded-3xl overflow-hidden bg-black" style={{ aspectRatio: "16/9" }}>
            <video
              src={reelVideo}
              className="w-full h-full object-cover"
              autoPlay
              muted
              loop
              playsInline
            />
            <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 40%)" }} />
            <div className="absolute bottom-6 left-6">
              <p className="text-white font-bold text-lg">Behind the Shot</p>
              <p className="text-white/50 text-sm">A moment from my travels</p>
            </div>
            <div className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold" style={{ background: "#e91e8c", color: "#fff" }}>
              🎬 Reel
            </div>
          </div>
        </div>
      </section>

      {/* BASKETBALL BANNER */}
      <section className="max-w-7xl mx-auto px-6 pb-28">
        <div className="relative rounded-3xl overflow-hidden" style={{ minHeight: 300 }}>
          <img src="https://images.unsplash.com/photo-1744725845508-054bf3b6d80c?w=1400&h=500&fit=crop&auto=format"
            alt="Woman holding basketball" className="absolute inset-0 w-full h-full object-cover"
            style={{ filter: "brightness(0.35) grayscale(20%)" }} />
          <div className="absolute inset-0" style={{ background: "linear-gradient(135deg,rgba(233,30,140,0.55) 0%,transparent 65%)" }} />
          <div className="relative z-10 p-10 md:p-16 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div>
              <p className="text-sm font-bold mb-3 tracking-widest uppercase" style={{ color: "#ffaadd" }}>Off the Court</p>
              <h2 className="text-4xl md:text-5xl font-black leading-tight">Basketball is<br />My Other Lab.</h2>
            </div>
            <p className="text-white/70 text-base leading-relaxed max-w-sm" style={{ fontFamily: "'Inter',sans-serif" }}>
              Pattern recognition, strategy, relentless iteration — just like training a model. Both teach me to never stop improving.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="border-t border-white/10" style={{ background: "linear-gradient(180deg,#0a0a0a 0%,#110008 100%)" }}>
        <div className="max-w-7xl mx-auto px-6 py-28 text-center">
          <p className="text-xs font-bold mb-6 tracking-widest uppercase" style={{ color: "#e91e8c" }}>Let&apos;s Connect</p>
          <h2 className="text-5xl md:text-7xl font-black leading-tight mb-6">Got a project?<br />Let&apos;s talk.</h2>
          <p className="text-white/50 text-base mb-12 max-w-md mx-auto" style={{ fontFamily: "'Inter',sans-serif" }}>
            Open to collaborations, internships, or a good conversation about AI, photography, or hoops.
          </p>
          <a href="mailto:shrutithapa4321@gmail.com"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-bold text-base transition-all hover:scale-105"
            style={{ backgroundColor: "#e91e8c", color: "#fff", boxShadow: "0 0 50px rgba(233,30,140,0.35)" }}>
            shrutithapa4321@gmail.com
            <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-sm">→</span>
          </a>
          <div className="flex items-center justify-center gap-8 mt-16 text-white/30 text-sm">
            <span className="hover:text-white/60 cursor-pointer transition-colors">LinkedIn</span>
            <span className="text-white/10">|</span>
            <span className="hover:text-white/60 cursor-pointer transition-colors">GitHub</span>
            <span className="text-white/10">|</span>
            <span className="hover:text-white/60 cursor-pointer transition-colors">Instagram</span>
          </div>
        </div>
        <div className="border-t border-white/5 py-6 max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-white/30 text-xs">© 2025 Shruti Thapa. All rights reserved.</p>
          <p className="text-white/20 text-xs">BCA · Christ University, Bangalore · AI/ML Aspirant</p>
        </div>
      </section>
    </div>
  );
}

type Project = { num: string; name: string; emoji: string; status: string; desc: string; tags: string[]; link: string | null; highlight: boolean };

function ProjectCard({ project }: { project: Project }) {
  const { ref, inView } = useInView(0.2);
  return (
    <div
      ref={ref}
      className="relative rounded-3xl overflow-hidden border p-8 md:p-10 flex flex-col justify-between gap-6 transition-all hover:scale-[1.02]"
      style={{
        background: project.highlight
          ? "linear-gradient(135deg,#1a0010 0%,#0d0008 100%)"
          : "linear-gradient(135deg,#120008 0%,#0a0a0a 100%)",
        borderColor: project.highlight ? "#e91e8c44" : "rgba(255,255,255,0.08)",
        boxShadow: project.highlight ? "0 0 40px rgba(233,30,140,0.12)" : "none",
        transform: inView ? "translateY(0)" : "translateY(40px)",
        opacity: inView ? 1 : 0,
        transition: `transform 0.7s cubic-bezier(0.34,1.4,0.64,1) ${project.highlight ? "100ms" : "0ms"}, opacity 0.5s ease`,
      }}
    >
      {/* glow blob */}
      <div className="absolute top-0 right-0 w-48 h-48 rounded-full blur-3xl opacity-15 pointer-events-none"
        style={{ background: "#e91e8c" }} />

      <div>
        <div className="flex items-start justify-between mb-4">
          <span className="num-glow text-3xl font-black transition-all" style={{ color: "#e91e8c33" }}>
            #{project.num}
          </span>
          <span className="text-xs font-bold px-3 py-1 rounded-full border"
            style={{ borderColor: "#e91e8c44", color: "#e91e8c", background: "#e91e8c10" }}>
            {project.status}
          </span>
        </div>
        <h3 className="text-3xl font-black mb-3">
          {project.emoji} {project.name}
        </h3>
        <p className="text-white/55 text-sm leading-relaxed" style={{ fontFamily: "'Inter',sans-serif" }}>
          {project.desc}
        </p>
      </div>

      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span key={t} className="px-3 py-1 rounded-full text-xs font-semibold border"
              style={{ borderColor: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.5)" }}>
              {t}
            </span>
          ))}
        </div>
        {project.link && (
          <a href={project.link} target="_blank" rel="noreferrer"
            className="flex items-center gap-2 text-sm font-bold transition-all hover:gap-3"
            style={{ color: "#e91e8c" }}>
            Visit Site →
          </a>
        )}
      </div>
    </div>
  );
}

function PhotoCard({ photo, index, hovered, onEnter, onLeave }: {
  photo: { src: string; alt: string; label: string; location: string };
  index: number; hovered: boolean; onEnter: () => void; onLeave: () => void;
}) {
  const { ref, inView } = useInView(0.15);
  return (
    <div
      ref={ref}
      className="relative rounded-2xl overflow-hidden cursor-pointer"
      style={{
        aspectRatio: "4/3",
        transform: inView ? "scale(1) translateY(0)" : "scale(0.85) translateY(40px)",
        opacity: inView ? 1 : 0,
        transition: `transform 0.7s cubic-bezier(0.34,1.4,0.64,1) ${index * 100}ms, opacity 0.5s ease ${index * 100}ms`,
      }}
      onMouseEnter={onEnter} onMouseLeave={onLeave}
    >
      <img src={photo.src} alt={photo.alt} className="w-full h-full object-cover"
        style={{
          filter: hovered ? "grayscale(0%)" : "grayscale(85%)",
          transform: hovered ? "scale(1.06)" : "scale(1)",
          transition: "filter 0.45s ease, transform 0.5s ease",
        }} />
      <div className="absolute inset-0" style={{ background: "linear-gradient(to top,rgba(0,0,0,0.75) 0%,transparent 55%)", opacity: hovered ? 1 : 0.4, transition: "opacity 0.35s ease" }} />
      <div className="absolute bottom-0 left-0 right-0 p-5"
        style={{ opacity: hovered ? 1 : 0, transform: hovered ? "translateY(0)" : "translateY(10px)", transition: "opacity 0.3s ease,transform 0.3s ease" }}>
        <p className="text-white font-bold text-base">{photo.label}</p>
        <p className="text-white/50 text-xs mt-0.5">📍 {photo.location}</p>
      </div>
      <div className="num-glow absolute top-4 left-4 text-xs font-black transition-all" style={{ color: "#e91e8c" }}>
        #{String(index + 1).padStart(2, "0")}
      </div>
    </div>
  );
}
