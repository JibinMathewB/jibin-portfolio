import { useState, useEffect, useRef } from "react";
import {
  Github, Linkedin, Mail, ExternalLink, Menu, X,
  ChevronDown, Award, Code2, MapPin, Calendar,
  Shield, Star, Send, Download, Eye, Terminal,
  BookOpen, Cpu, Database, Globe, Layers, GitBranch
} from "lucide-react";

/* ─────────────────────────────────────────────
   GLOBAL STYLES
───────────────────────────────────────────── */
const GLOBAL_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;900&family=Crimson+Text:ital,wght@0,400;0,600;1,400&family=Inter:wght@300;400;500;600&display=swap');

*{box-sizing:border-box;}
html{scroll-behavior:smooth;}
body{background:#05050A;overflow-x:hidden;font-family:'Inter',sans-serif;}

::-webkit-scrollbar{width:5px;}
::-webkit-scrollbar-track{background:#05050A;}
::-webkit-scrollbar-thumb{background:#DEBE5C44;border-radius:3px;}
::-webkit-scrollbar-thumb:hover{background:#DEBE5C88;}

/* ── Fonts ── */
.f-display{font-family:'Cinzel',serif;}
.f-serif{font-family:'Crimson Text',serif;}

/* ── Keyframes ── */
@keyframes fogDrift{
  0%,100%{transform:translateX(-3%)scaleX(1.05);opacity:.16;}
  50%{transform:translateX(3%)scaleX(.96);opacity:.26;}
}
@keyframes fogDrift2{
  0%,100%{transform:translateX(4%)scaleX(.95);opacity:.10;}
  50%{transform:translateX(-4%)scaleX(1.07);opacity:.20;}
}
@keyframes fogDrift3{
  0%,100%{transform:translateX(-1%)translateY(6px)scaleX(1.03);opacity:.07;}
  50%{transform:translateX(1%)translateY(-6px)scaleX(.98);opacity:.14;}
}
@keyframes fadeUp{
  from{opacity:0;transform:translateY(36px);}
  to{opacity:1;transform:translateY(0);}
}
@keyframes shimmer{
  0%{background-position:-400% center;}
  100%{background-position:400% center;}
}
@keyframes float{
  0%,100%{transform:translateY(0);}
  50%{transform:translateY(-10px);}
}
@keyframes pulse{
  0%,100%{box-shadow:0 0 18px rgba(201,168,76,.25),0 0 40px rgba(201,168,76,.1);}
  50%{box-shadow:0 0 30px rgba(201,168,76,.45),0 0 65px rgba(201,168,76,.22);}
}
@keyframes bounce{
  0%,100%{transform:translateY(0);opacity:1;}
  50%{transform:translateY(8px);opacity:.4;}
}
@keyframes starTwinkle{
  0%,100%{opacity:.3;}
  50%{opacity:1;}
}
@keyframes lineGrow{
  from{height:0;}
  to{height:100%;}
}

/* ── Applied animations ── */
.fog-1{animation:fogDrift 16s ease-in-out infinite;}
.fog-2{animation:fogDrift2 22s ease-in-out infinite;}
.fog-3{animation:fogDrift3 28s ease-in-out infinite;}
.anim-float{animation:float 5s ease-in-out infinite;}
.anim-bounce{animation:bounce 2s ease-in-out infinite;}
.anim-pulse{animation:pulse 3s ease-in-out infinite;}

.h1{animation:fadeUp 1s ease-out .2s both;}
.h2{animation:fadeUp 1s ease-out .45s both;}
.h3{animation:fadeUp 1s ease-out .7s both;}
.h4{animation:fadeUp 1s ease-out .95s both;}
.h5{animation:fadeUp 1s ease-out 1.2s both;}

.gold-text{
  background:linear-gradient(90deg,#DEBE5C 0%,#F0D070 33%,#DEBE5C 66%,#F0D070 100%);
  background-size:400% auto;
  -webkit-background-clip:text;
  -webkit-text-fill-color:transparent;
  background-clip:text;
  animation:shimmer 6s linear infinite;
}

/* ── Scroll reveal ── */
.reveal{opacity:0;transform:translateY(38px);transition:opacity .75s ease,transform .75s ease;}
.reveal.visible{opacity:1;transform:translateY(0);}
.d1{transition-delay:.08s;}
.d2{transition-delay:.18s;}
.d3{transition-delay:.28s;}
.d4{transition-delay:.38s;}
.d5{transition-delay:.48s;}
.d6{transition-delay:.58s;}

/* ── Dividers ── */
.gold-line{width:100%;height:1px;background:linear-gradient(90deg,transparent,rgba(201,168,76,.55) 30%,rgba(201,168,76,.85) 50%,rgba(201,168,76,.55) 70%,transparent);}

/* ── Buttons ── */
.btn-gold{
  display:inline-flex;align-items:center;gap:8px;
  padding:13px 30px;
  background:transparent;
  border:1px solid #DEBE5C;
  color:#DEBE5C;
  font-family:'Cinzel',serif;font-size:.68rem;letter-spacing:.22em;text-transform:uppercase;
  cursor:pointer;text-decoration:none;
  transition:background .3s,color .3s,box-shadow .3s,transform .2s;
}
.btn-gold:hover{
  background:#DEBE5C;color:#05050A;
  box-shadow:0 0 28px rgba(201,168,76,.45);
  transform:translateY(-2px);
}
.btn-outline{
  display:inline-flex;align-items:center;gap:8px;
  padding:13px 30px;
  background:rgba(201,168,76,.07);
  border:1px solid rgba(201,168,76,.28);
  color:#D4D4D4;
  font-family:'Cinzel',serif;font-size:.68rem;letter-spacing:.22em;text-transform:uppercase;
  cursor:pointer;text-decoration:none;
  transition:background .3s,color .3s,border-color .3s,transform .2s;
}
.btn-outline:hover{
  background:rgba(201,168,76,.15);
  border-color:#DEBE5C;
  color:#DEBE5C;
  transform:translateY(-2px);
}

/* ── Nav link ── */
.nav-a{
  position:relative;color:#ADADAD;
  font-family:'Cinzel',serif;font-size:.72rem;letter-spacing:.18em;text-transform:uppercase;
  text-decoration:none;cursor:pointer;
  transition:color .25s;
}
.nav-a::after{
  content:'';position:absolute;bottom:-4px;left:0;
  width:0;height:1px;background:#DEBE5C;
  transition:width .3s ease;
}
.nav-a:hover{color:#DEBE5C;}
.nav-a:hover::after{width:100%;}

/* ── Skill cards ── */
.skill-card{
  transition:transform .3s ease,box-shadow .3s ease,border-color .3s ease;
}
.skill-card:hover{
  transform:translateY(-9px) scale(1.02);
  box-shadow:0 16px 44px rgba(201,168,76,.28);
  border-color:#DEBE5C !important;
}

/* ── Project cards ── */
.proj-card{transition:transform .35s ease,box-shadow .35s ease;}
.proj-card:hover{
  transform:translateY(-7px);
  box-shadow:0 22px 55px rgba(201,168,76,.16);
}

/* ── Cert cards ── */
.cert-card{transition:transform .3s ease,box-shadow .3s ease,border-color .3s ease;}
.cert-card:hover{
  transform:translateY(-6px)rotate(.4deg);
  box-shadow:0 16px 44px rgba(201,168,76,.32);
  border-color:#DEBE5C !important;
}

/* ── Form inputs ── */
.f-input{
  width:100%;padding:13px 16px;
  background:rgba(255,255,255,.035);
  border:1px solid rgba(201,168,76,.18);
  color:#E0E0E0;font-family:'Inter',sans-serif;font-size:.88rem;
  outline:none;transition:border-color .3s,box-shadow .3s;
}
.f-input:focus{border-color:#DEBE5C;box-shadow:0 0 18px rgba(201,168,76,.1);}
.f-input::placeholder{color:#3A3A3A;}

/* ── Timeline responsive ── */
@media(max-width:767px){
  .tl-center{left:28px !important;}
  .tl-left,.tl-right{
    width:100% !important;
    padding-left:68px !important;
    padding-right:0 !important;
    text-align:left !important;
    align-items:flex-start !important;
  }
  .tl-dot{left:28px !important;transform:translateX(-50%) !important;}
}

/* ── Stars ── */
.star{
  position:absolute;border-radius:50%;
  background:#DEBE5C;
  animation:starTwinkle 3s ease-in-out infinite;
}
`;

/* ─────────────────────────────────────────────
   CASTLE SVG
───────────────────────────────────────────── */
const Castle = () => (
  <svg
    viewBox="0 0 1400 320"
    preserveAspectRatio="xMidYMax meet"
    className="w-full"
    aria-hidden="true"
  >
    {/* distant hills */}
    <polygon points="0,320 180,195 360,320" fill="#0A0A12" opacity=".55"/>
    <polygon points="120,320 310,175 500,320" fill="#0A0A12" opacity=".4"/>
    <polygon points="900,320 1090,178 1280,320" fill="#0A0A12" opacity=".4"/>
    <polygon points="1040,320 1230,192 1420,320" fill="#0A0A12" opacity=".55"/>
    {/* far left wall */}
    <rect x="0" y="268" width="330" height="52" fill="#0C0C16"/>
    <rect x="15" y="248" width="20" height="22" fill="#0C0C16"/>
    <rect x="44" y="248" width="20" height="22" fill="#0C0C16"/>
    <rect x="73" y="248" width="20" height="22" fill="#0C0C16"/>
    <rect x="102" y="248" width="20" height="22" fill="#0C0C16"/>
    <rect x="131" y="248" width="20" height="22" fill="#0C0C16"/>
    <rect x="160" y="248" width="20" height="22" fill="#0C0C16"/>
    <rect x="189" y="248" width="20" height="22" fill="#0C0C16"/>
    <rect x="218" y="248" width="20" height="22" fill="#0C0C16"/>
    <rect x="247" y="248" width="20" height="22" fill="#0C0C16"/>
    <rect x="276" y="248" width="20" height="22" fill="#0C0C16"/>
    {/* left flank tower */}
    <rect x="316" y="190" width="72" height="130" fill="#0E0E18"/>
    <rect x="318" y="170" width="17" height="22" fill="#0E0E18"/>
    <rect x="340" y="170" width="17" height="22" fill="#0E0E18"/>
    <rect x="362" y="170" width="17" height="22" fill="#0E0E18"/>
    {/* left connector */}
    <rect x="382" y="234" width="158" height="86" fill="#0E0E18"/>
    <rect x="384" y="215" width="16" height="21" fill="#0E0E18"/>
    <rect x="406" y="215" width="16" height="21" fill="#0E0E18"/>
    <rect x="428" y="215" width="16" height="21" fill="#0E0E18"/>
    <rect x="450" y="215" width="16" height="21" fill="#0E0E18"/>
    <rect x="472" y="215" width="16" height="21" fill="#0E0E18"/>
    {/* left main tower */}
    <rect x="532" y="118" width="90" height="202" fill="#101018"/>
    <rect x="534" y="97" width="19" height="24" fill="#101018"/>
    <rect x="558" y="97" width="19" height="24" fill="#101018"/>
    <rect x="582" y="97" width="19" height="24" fill="#101018"/>
    <rect x="606" y="97" width="19" height="24" fill="#101018"/>
    {/* CENTER KEEP */}
    <rect x="617" y="52" width="166" height="268" fill="#121220"/>
    <rect x="619" y="28" width="21" height="27" fill="#121220"/>
    <rect x="646" y="28" width="21" height="27" fill="#121220"/>
    <rect x="673" y="28" width="21" height="27" fill="#121220"/>
    <rect x="700" y="28" width="21" height="27" fill="#121220"/>
    <rect x="727" y="28" width="21" height="27" fill="#121220"/>
    <rect x="754" y="28" width="21" height="27" fill="#121220"/>
    <rect x="781" y="28" width="21" height="27" fill="#121220"/>
    {/* gate arch */}
    <rect x="672" y="192" width="56" height="128" fill="#05050A"/>
    <ellipse cx="700" cy="192" rx="28" ry="20" fill="#05050A"/>
    {/* gate details — thin gold line hint */}
    <rect x="698" y="192" width="4" height="128" fill="rgba(201,168,76,.05)"/>
    {/* right main tower */}
    <rect x="778" y="118" width="90" height="202" fill="#101018"/>
    <rect x="780" y="97" width="19" height="24" fill="#101018"/>
    <rect x="804" y="97" width="19" height="24" fill="#101018"/>
    <rect x="828" y="97" width="19" height="24" fill="#101018"/>
    <rect x="852" y="97" width="19" height="24" fill="#101018"/>
    {/* right connector */}
    <rect x="860" y="234" width="158" height="86" fill="#0E0E18"/>
    <rect x="862" y="215" width="16" height="21" fill="#0E0E18"/>
    <rect x="884" y="215" width="16" height="21" fill="#0E0E18"/>
    <rect x="906" y="215" width="16" height="21" fill="#0E0E18"/>
    <rect x="928" y="215" width="16" height="21" fill="#0E0E18"/>
    <rect x="950" y="215" width="16" height="21" fill="#0E0E18"/>
    {/* right flank tower */}
    <rect x="1012" y="190" width="72" height="130" fill="#0E0E18"/>
    <rect x="1014" y="170" width="17" height="22" fill="#0E0E18"/>
    <rect x="1036" y="170" width="17" height="22" fill="#0E0E18"/>
    <rect x="1058" y="170" width="17" height="22" fill="#0E0E18"/>
    {/* far right wall */}
    <rect x="1070" y="268" width="330" height="52" fill="#0C0C16"/>
    <rect x="1075" y="248" width="20" height="22" fill="#0C0C16"/>
    <rect x="1104" y="248" width="20" height="22" fill="#0C0C16"/>
    <rect x="1133" y="248" width="20" height="22" fill="#0C0C16"/>
    <rect x="1162" y="248" width="20" height="22" fill="#0C0C16"/>
    <rect x="1191" y="248" width="20" height="22" fill="#0C0C16"/>
    <rect x="1220" y="248" width="20" height="22" fill="#0C0C16"/>
    <rect x="1249" y="248" width="20" height="22" fill="#0C0C16"/>
    <rect x="1278" y="248" width="20" height="22" fill="#0C0C16"/>
    <rect x="1307" y="248" width="20" height="22" fill="#0C0C16"/>
    <rect x="1336" y="248" width="20" height="22" fill="#0C0C16"/>
    {/* ground line */}
    <rect x="0" y="318" width="1400" height="4" fill="#0A0A14"/>
  </svg>
);

/* ─────────────────────────────────────────────
   ORNAMENT DIVIDER
───────────────────────────────────────────── */
const Ornament = ({ label, sub }) => (
  <div className="text-center mb-16">
    <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:"16px", marginBottom:"12px" }}>
      <span style={{ flex:1, maxWidth:"140px", height:"1px", background:"linear-gradient(90deg,transparent,rgba(201,168,76,.5))" }}/>
      <span style={{ color:"#DEBE5C", fontSize:"1.1rem" }}>✦</span>
      <span style={{ flex:1, maxWidth:"140px", height:"1px", background:"linear-gradient(90deg,rgba(201,168,76,.5),transparent)" }}/>
    </div>
    {sub && <p className="f-serif" style={{ color:"#8A8A8A", fontSize:"1rem", marginBottom:"8px", letterSpacing:".05em" }}>{sub}</p>}
    <h2 className="f-display gold-text" style={{ fontSize:"clamp(1.8rem,4vw,2.8rem)", fontWeight:700, letterSpacing:".08em", lineHeight:1.2 }}>
      {label}
    </h2>
  </div>
);

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const SKILLS = [
  { name:"Python",         Icon:Terminal,  desc:"Programming Language",             col:"#3B82F6" },
  { name:"JavaScript",     Icon:Cpu,       desc:"Programming Language",             col:"#EAB308" },
  { name:"Dart",           Icon:Globe,     desc:"Programming Language",             col:"#8B5CF6" },
  { name:"HTML / CSS",     Icon:Code2,     desc:"Web Technologies",                 col:"#F97316" },
  { name:"React.js",       Icon:Layers,    desc:"Frontend Framework (Learning)",    col:"#06B6D4" },
  { name:"React Native",   Icon:Star,      desc:"Cross-Platform Mobile (Learning)", col:"#F59E0B" },
  { name:"Flutter",        Icon:Shield,    desc:"Cross-Platform Mobile (Learning)", col:"#14B8A6" },
  { name:"Node.js / Express", Icon:Database, desc:"Backend Framework (Learning)",  col:"#10B981" },
  { name:"MongoDB · MySQL · Git", Icon:GitBranch, desc:"Databases & Tools",         col:"#EC4899" },
];

const PROJECTS = [
  {
    title:"CareNet+",
    sub:"AI-Powered Rural Healthcare Platform",
    desc:"Multilingual AI healthcare app with 14 modules supporting 5 languages (Tamil, Malayalam, Hindi, Telugu, English) via voice, text, and image input. Features AI symptom triage, automated PDF health report generation, real-time hospital discovery via OpenStreetMap, and a virtual AI doctor character with multilingual voice responses.",
    tags:["Flutter","Dart","Groq API","Llama 3.3","OpenStreetMap"],
    github:"https://github.com/JibinMathewB/carenet_plus.v2",
    live:"#",
    badge:"Flagship",
    badgeColor:"#DEBE5C",
  },
  {
    title:"TraceNest",
    sub:"Community Lost & Found Mobile App",
    desc:"Cross-platform mobile app built with React Native using keyword-based similarity matching to connect lost item reports with potential matches. Includes image upload, AsyncStorage-based data persistence, and contact-based communication for secure, server-free user interaction.",
    tags:["React Native","JavaScript","AsyncStorage"],
    github:"https://github.com/JibinMathewB/tracenest",
    live:"#",
    badge:null,
    badgeColor:null,
  },
  {
    title:"Sarah Bot",
    sub:"AI Nurse Assistant with IoT Integration",
    desc:"Conceptualized an AI-powered healthcare assistant integrating IoT-based patient monitoring, medication reminders, and centralized health data management.",
    tags:["AI","IoT","Healthcare"],
    github:"https://github.com/JibinMathewB/carenet_plus.v2",
    live:null,
    badge:"Conceptualized",
    badgeColor:"#6B7280",
  },
];

const TIMELINE = [
  { year:"2023", title:"B.E. Robotics & Automation", org:"KVCET, Chengalpattu",
    desc:"Enrolled at Karpaga Vinayaga College of Engineering and Technology, pursuing a B.E. in Robotics and Automation with a Minor in Full Stack Development.",
    Icon:BookOpen, type:"education" },
  { year:"2024", title:"CareNet+ — Flagship Build", org:"Personal Project",
    desc:"Designed and built CareNet+, an AI-powered multilingual rural healthcare application featuring 14 modules and serving communities across 5 Indian languages.",
    Icon:Cpu, type:"project" },
  { year:"2025", title:"Class Topper Award", org:"KVCET — Third Year",
    desc:"Recognized with the Class Topper Award for outstanding academic performance in B.E. Robotics and Automation.",
    Icon:Award, type:"achievement" },
  { year:"2025", title:"1st Place — ASIMOV '25 Tech Expo", org:"Easwari Engineering College",
    desc:"Won first place with a ROS2-controlled autonomous vehicle, built as part of a team project at the inter-college tech expo.",
    Icon:Star, type:"achievement" },
  { year:"2025", title:"Hackathons & Robotics Challenges", org:"VIT Chennai · TN Skills 2025",
    desc:"Built an AI-powered Duplicate Bug Detection and Defect Intelligence System at a 24-hour hackathon, and qualified from Level 1 to Round 2 in TN Skills 2025 — Autonomous Mobile Robotics.",
    Icon:Shield, type:"achievement" },
  { year:"2027", title:"B.E. Graduation", org:"Target — Early 2027",
    desc:"Expected graduation in Robotics & Automation with a Minor in Full Stack Development. Targeting tier-1 software company placements in Chennai and beyond.",
    Icon:Award, type:"future" },
];

const CERTS = [
  { title:"30-Day Full Stack Development Master Class", org:"Novitech",                year:"2025" },
  { title:"MongoDB Developer Learning Path (18 Certifications)", org:"MongoDB University", year:"2025" },
  { title:"NPTEL Elite Certification — Microrobotics", org:"NPTEL",                     year:"2025" },
];

/* ─────────────────────────────────────────────
   HOOK: scroll reveal
───────────────────────────────────────────── */
function useReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.1 }
    );
    document.querySelectorAll(".reveal").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

/* ─────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────── */
export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({ name:"", email:"", message:"" });
  const [sent, setSent] = useState(false);
  useReveal();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive:true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label:"About",        href:"#about"   },
    { label:"Skills",       href:"#skills"  },
    { label:"Projects",     href:"#projects"},
    { label:"Journey",      href:"#timeline"},
    { label:"Citadel",      href:"#certs"   },
    { label:"Contact",      href:"#contact" },
  ];

  const scroll = href => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior:"smooth" });
  };

  const handleForm = e => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    window.location.href = `mailto:mathew96jibin@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
    setFormData({ name:"", email:"", message:"" });
    setTimeout(() => setSent(false), 4000);
  };

  /* ── Stars ── */
  const stars = Array.from({ length:28 }, (_, i) => ({
    id:i,
    top: Math.random()*90,
    left: Math.random()*100,
    size: Math.random()*2.5 + 1,
    delay: Math.random()*4,
    dur: Math.random()*3 + 2,
  }));

  return (
    <div style={{ background:"#05050A", color:"#E0E0E0", minHeight:"100vh" }}>
      <style>{GLOBAL_CSS}</style>

      {/* ────────────────── NAV ────────────────── */}
      <nav
        style={{
          position:"fixed", top:0, left:0, right:0, zIndex:999,
          background: scrolled ? "rgba(5,5,10,.97)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(201,168,76,.12)" : "none",
          transition:"background .4s,border-color .4s,backdrop-filter .4s",
          padding:"0 5%",
        }}
      >
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", height:"64px" }}>
          {/* Logo */}
          <span
            className="f-display"
            style={{ color:"#DEBE5C", fontSize:"1.25rem", fontWeight:700, letterSpacing:".18em", cursor:"pointer" }}
            onClick={() => window.scrollTo({ top:0, behavior:"smooth" })}
          >
            JBM
          </span>

          {/* Desktop nav */}
          <div className="hidden md:flex" style={{ gap:"32px", alignItems:"center" }}>
            {navLinks.map(n => (
              <button key={n.href} className="nav-a" onClick={() => scroll(n.href)}
                style={{ background:"none", border:"none", padding:"4px 0", cursor:"pointer" }}>
                {n.label}
              </button>
            ))}
            <a
              href="#contact"
              className="btn-gold"
              style={{ padding:"9px 22px", fontSize:".65rem" }}
              onClick={e=>{ e.preventDefault(); scroll("#contact"); }}
            >
              Hire Me
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="flex md:hidden"
            style={{ background:"none", border:"none", color:"#DEBE5C", cursor:"pointer", padding:"6px" }}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22}/> : <Menu size={22}/>}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div style={{
            background:"rgba(5,5,10,.98)",
            borderTop:"1px solid rgba(201,168,76,.12)",
            borderBottom:"1px solid rgba(201,168,76,.12)",
            padding:"20px 0",
          }}>
            {navLinks.map(n => (
              <button key={n.href}
                style={{ display:"block", width:"100%", background:"none", border:"none",
                  padding:"12px 0", textAlign:"center", color:"#ADADAD", cursor:"pointer",
                  fontFamily:"'Cinzel',serif", fontSize:".75rem", letterSpacing:".18em", textTransform:"uppercase" }}
                onClick={() => scroll(n.href)}
              >
                {n.label}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* ────────────────── HERO ────────────────── */}
      <section
        id="hero"
        style={{
          minHeight:"100vh", position:"relative", display:"flex",
          flexDirection:"column", alignItems:"center", justifyContent:"center",
          overflow:"hidden",
          background:"radial-gradient(ellipse 80% 60% at 50% 0%,rgba(25,18,5,.9) 0%,#05050A 70%)",
        }}
      >
        {/* Background texture */}
        <div style={{
          position:"absolute", inset:0, zIndex:0,
          backgroundImage:"repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(255,255,255,.008) 3px,rgba(255,255,255,.008) 4px)",
          pointerEvents:"none",
        }}/>

        {/* Stars */}
        {stars.map(s => (
          <div key={s.id} className="star" style={{
            top:`${s.top}%`, left:`${s.left}%`,
            width:`${s.size}px`, height:`${s.size}px`,
            animationDuration:`${s.dur}s`, animationDelay:`${s.delay}s`,
          }}/>
        ))}

        {/* Radial glow top */}
        <div style={{
          position:"absolute", top:"-10%", left:"50%", transform:"translateX(-50%)",
          width:"700px", height:"400px", borderRadius:"50%",
          background:"radial-gradient(ellipse,rgba(201,168,76,.07) 0%,transparent 70%)",
          pointerEvents:"none", zIndex:1,
        }}/>

        {/* Content */}
        <div style={{ position:"relative", zIndex:10, textAlign:"center", padding:"100px 5% 40px", maxWidth:"900px", margin:"0 auto" }}>
          {/* Crown badge */}
          <div className="h1" style={{ display:"inline-flex", alignItems:"center", gap:"10px",
            border:"1px solid rgba(201,168,76,.25)", padding:"6px 20px", marginBottom:"28px",
            background:"rgba(201,168,76,.05)" }}>
            <span style={{ color:"#DEBE5C", fontSize:".65rem" }}>✦</span>
            <span className="f-display" style={{ color:"#DEBE5C", fontSize:".65rem", letterSpacing:".25em", textTransform:"uppercase" }}>
              Software Developer
            </span>
            <span style={{ color:"#DEBE5C", fontSize:".65rem" }}>✦</span>
          </div>

          {/* Profile avatar */}
          <div className="h2 anim-float anim-pulse" style={{
            width:"100px", height:"100px", borderRadius:"50%",
            background:"linear-gradient(135deg,#1A1510,#2A1F0A)",
            border:"2px solid rgba(201,168,76,.45)",
            display:"flex", alignItems:"center", justifyContent:"center",
            margin:"0 auto 24px",
            fontSize:"2rem", fontFamily:"'Cinzel',serif",
            color:"#DEBE5C", fontWeight:700,
          }}>
            JB
          </div>

          {/* Name */}
          <h1 className="h3 f-display" style={{
            fontSize:"clamp(2.4rem,7vw,5rem)", fontWeight:600,
            letterSpacing:".06em", lineHeight:1.1, marginBottom:"14px",
            color:"#F0EAD8",
          }}>
            JIBIN B MATHEW
          </h1>

          {/* Title */}
          <p className="h4 f-serif" style={{
            fontSize:"clamp(1rem,2.5vw,1.35rem)", color:"#9A9A9A",
            letterSpacing:".08em", marginBottom:"10px",
          }}>
            Software Developer &nbsp;·&nbsp; Python Enthusiast
          </p>
          <p className="h4" style={{
            fontSize:".82rem", color:"#5A5A5A", letterSpacing:".12em",
            textTransform:"uppercase", marginBottom:"40px",
          }}>
            B.E. Robotics &amp; Automation &nbsp;·&nbsp; KVCET, Chengalpattu
          </p>

          {/* Buttons */}
          <div className="h5" style={{ display:"flex", flexWrap:"wrap", gap:"14px", justifyContent:"center" }}>
            <button className="btn-gold" onClick={() => scroll("#projects")}>
              <Eye size={14}/> View Projects
            </button>
            <a className="btn-outline" href="/resume.pdf" download>
              <Download size={14}/> Download Resume
            </a>
            <button className="btn-outline" onClick={() => scroll("#contact")}>
              <Send size={14}/> Contact Me
            </button>
          </div>
        </div>

        {/* Fog layers */}
        {[
          { cls:"fog-1", bottom:0,  h:"38%", opacity:.9  },
          { cls:"fog-2", bottom:0,  h:"28%", opacity:.85 },
          { cls:"fog-3", bottom:0,  h:"20%", opacity:.8  },
        ].map((f,i) => (
          <div key={i} className={f.cls} style={{
            position:"absolute", bottom:f.bottom, left:"-8%", width:"116%", height:f.h,
            background:"radial-gradient(ellipse 65% 100% at 50% 100%,rgba(200,210,230,.09) 0%,transparent 68%)",
            pointerEvents:"none", zIndex:8,
          }}/>
        ))}

        {/* Castle */}
        <div style={{ position:"absolute", bottom:0, left:0, right:0, zIndex:7, pointerEvents:"none" }}>
          <Castle/>
        </div>

        {/* Scroll cue */}
        <div className="anim-bounce" style={{
          position:"absolute", bottom:"28px", left:"50%", transform:"translateX(-50%)",
          zIndex:20, display:"flex", flexDirection:"column", alignItems:"center", gap:"6px",
          color:"rgba(201,168,76,.45)",
        }}>
          <span style={{ fontSize:".58rem", fontFamily:"'Cinzel',serif", letterSpacing:".2em", textTransform:"uppercase" }}>Scroll</span>
          <ChevronDown size={16}/>
        </div>
      </section>

      {/* ────────────────── ABOUT ────────────────── */}
      <section id="about" style={{ padding:"110px 5%", background:"#07070E" }}>
        <div style={{ maxWidth:"1100px", margin:"0 auto" }}>
          <div className="reveal">
            <Ornament label="THE KINGDOM" sub="ABOUT THE DEVELOPER"/>
          </div>

          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:"48px", alignItems:"start" }}>
            {/* Bio */}
            <div className="reveal d1">
              <div style={{ display:"flex", alignItems:"center", gap:"12px", marginBottom:"20px" }}>
                <span style={{ width:"3px", height:"40px", background:"linear-gradient(180deg,#DEBE5C,transparent)", display:"block" }}/>
                <div>
                  <p style={{ color:"#DEBE5C", fontSize:".68rem", fontFamily:"'Cinzel',serif", letterSpacing:".2em", textTransform:"uppercase" }}>
                    OF HOUSE MATHEW
                  </p>
                  <h3 className="f-display" style={{ color:"#F0EAD8", fontSize:"1.3rem", fontWeight:600 }}>
                    THE DEVELOPER'S CHRONICLE
                  </h3>
                </div>
              </div>

              <p className="f-serif" style={{ color:"#ADADAD", fontSize:"1.08rem", lineHeight:1.85, marginBottom:"18px" }}>
                A final-year B.E. student in Robotics &amp; Automation with a Minor in Full Stack Development at Karpaga Vinayaga College of Engineering and Technology, Chengalpattu — graduating in early 2027.
              </p>
              <p className="f-serif" style={{ color:"#ADADAD", fontSize:"1.08rem", lineHeight:1.85, marginBottom:"18px" }}>
                Aspiring Software Engineer with interests in Mobile Application Development, AI, IoT, and Intelligent Automation. Seeking internship opportunities to apply technical skills, contribute to impactful software solutions, and gain hands-on industry experience.
              </p>
              <p className="f-serif" style={{ color:"#ADADAD", fontSize:"1.08rem", lineHeight:1.85 }}>
                With a unique intersection of robotics engineering and full-stack development, I build AI-integrated applications that solve real-world problems — from multilingual rural healthcare to intelligent developer tools.
              </p>

              {/* Stats row */}
              <div style={{ display:"flex", gap:"32px", marginTop:"32px", flexWrap:"wrap" }}>
                {[["3+","Projects Built"],["8.36","CGPA"],["2027","Graduation"]].map(([n,l]) => (
                  <div key={l}>
                    <p className="f-display" style={{ color:"#DEBE5C", fontSize:"2rem", fontWeight:700, lineHeight:1 }}>{n}</p>
                    <p style={{ color:"#6A6A6A", fontSize:".72rem", letterSpacing:".12em", textTransform:"uppercase", marginTop:"4px" }}>{l}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Education + Objective cards */}
            <div className="reveal d2" style={{ display:"flex", flexDirection:"column", gap:"20px" }}>
              {/* Education card */}
              <div style={{
                background:"linear-gradient(135deg,#0F0F1A,#141420)",
                border:"1px solid rgba(201,168,76,.18)",
                padding:"24px",
              }}>
                <div style={{ display:"flex", alignItems:"center", gap:"10px", marginBottom:"16px" }}>
                  <BookOpen size={16} color="#DEBE5C"/>
                  <span className="f-display" style={{ color:"#DEBE5C", fontSize:".68rem", letterSpacing:".2em", textTransform:"uppercase" }}>
                    EDUCATION
                  </span>
                </div>
                <h4 className="f-display" style={{ color:"#F0EAD8", fontSize:"1rem", fontWeight:600, marginBottom:"6px" }}>
                  B.E. Robotics &amp; Automation
                </h4>
                <p style={{ color:"#8A8A8A", fontSize:".85rem", marginBottom:"4px" }}>
                  Karpaga Vinayaga College of Engineering and Technology
                </p>
                <p style={{ color:"#5A5A5A", fontSize:".8rem" }}>Chengalpattu, Tamil Nadu &nbsp;·&nbsp; Expected 2027</p>
                <div style={{ marginTop:"14px", paddingTop:"14px", borderTop:"1px solid rgba(201,168,76,.1)" }}>
                  <p style={{ color:"#DEBE5C", fontSize:".75rem", fontFamily:"'Cinzel',serif", letterSpacing:".12em", marginBottom:"4px" }}>MINOR</p>
                  <p style={{ color:"#ADADAD", fontSize:".88rem", marginBottom:"10px" }}>Full Stack Development</p>
                  <p style={{ color:"#DEBE5C", fontSize:".75rem", fontFamily:"'Cinzel',serif", letterSpacing:".12em", marginBottom:"4px" }}>CGPA</p>
                  <p style={{ color:"#ADADAD", fontSize:".88rem" }}>8.36 / 10.0 &nbsp;·&nbsp; No History of Arrears</p>
                </div>
              </div>

              {/* Career objective */}
              <div style={{
                background:"linear-gradient(135deg,#0F100E,#141512)",
                border:"1px solid rgba(201,168,76,.12)",
                padding:"24px",
              }}>
                <div style={{ display:"flex", alignItems:"center", gap:"10px", marginBottom:"14px" }}>
                  <MapPin size={16} color="#DEBE5C"/>
                  <span className="f-display" style={{ color:"#DEBE5C", fontSize:".68rem", letterSpacing:".2em", textTransform:"uppercase" }}>
                    CAREER OBJECTIVE
                  </span>
                </div>
                <p className="f-serif" style={{ color:"#ADADAD", fontSize:"1rem", lineHeight:1.8 }}>
                  Aspiring Software Engineer with interests in Mobile Application Development, AI, IoT, and Intelligent Automation. Seeking internship opportunities to apply technical skills, contribute to impactful software solutions, and gain hands-on industry experience.
                </p>
              </div>

              {/* Location */}
              <div style={{ display:"flex", alignItems:"center", gap:"10px", padding:"14px 20px",
                background:"rgba(201,168,76,.04)", border:"1px solid rgba(201,168,76,.1)" }}>
                <MapPin size={14} color="#DEBE5C"/>
                <span style={{ color:"#8A8A8A", fontSize:".85rem" }}>Chengalpattu / Chennai, Tamil Nadu, India</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div style={{ padding:"0 5%" }}><div className="gold-line"/></div>

      {/* ────────────────── SKILLS ────────────────── */}
      <section id="skills" style={{ padding:"110px 5%", background:"#05050A" }}>
        <div style={{ maxWidth:"1100px", margin:"0 auto" }}>
          <div className="reveal">
            <Ornament label="THE ARSENAL" sub="TECHNICAL SKILLS"/>
          </div>

          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:"18px" }}>
            {SKILLS.map((sk, i) => (
              <div key={sk.name} className={`skill-card reveal d${(i%6)+1}`}
                style={{
                  background:"linear-gradient(135deg,#0E0E1A,#141420)",
                  border:"1px solid rgba(201,168,76,.14)",
                  padding:"24px 20px",
                  textAlign:"center",
                  position:"relative",
                  overflow:"hidden",
                }}
              >
                {/* top accent line */}
                <div style={{ position:"absolute", top:0, left:"20%", right:"20%", height:"2px",
                  background:`linear-gradient(90deg,transparent,${sk.col}66,transparent)` }}/>

                <div style={{
                  width:"44px", height:"44px", borderRadius:"50%",
                  background:`radial-gradient(circle,${sk.col}22 0%,transparent 70%)`,
                  border:`1px solid ${sk.col}33`,
                  display:"flex", alignItems:"center", justifyContent:"center",
                  margin:"0 auto 12px",
                }}>
                  <sk.Icon size={20} color={sk.col}/>
                </div>

                <h3 className="f-display" style={{ color:"#F0EAD8", fontSize:".92rem", fontWeight:600, letterSpacing:".06em", marginBottom:"8px" }}>
                  {sk.name}
                </h3>
                <p style={{ color:"#5A5A5A", fontSize:".75rem", letterSpacing:".04em" }}>
                  {sk.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div style={{ padding:"0 5%" }}><div className="gold-line"/></div>

      {/* ────────────────── PROJECTS ────────────────── */}
      <section id="projects" style={{ padding:"110px 5%", background:"#07070E" }}>
        <div style={{ maxWidth:"1100px", margin:"0 auto" }}>
          <div className="reveal">
            <Ornament label="BATTLE RECORDS" sub="FEATURED PROJECTS"/>
          </div>

          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))", gap:"24px" }}>
            {PROJECTS.map((p, i) => (
              <div key={p.title} className={`proj-card reveal d${i+1}`}
                style={{
                  background:"linear-gradient(160deg,#0E0E18,#111118)",
                  border:`1px solid ${p.badge==="Flagship" ? "rgba(201,168,76,.35)" : "rgba(201,168,76,.12)"}`,
                  padding:"28px",
                  display:"flex", flexDirection:"column",
                  position:"relative", overflow:"hidden",
                }}
              >
                {/* ambient glow for flagship */}
                {p.badge==="Flagship" && (
                  <div style={{
                    position:"absolute", top:"-30%", right:"-20%",
                    width:"200px", height:"200px", borderRadius:"50%",
                    background:"radial-gradient(circle,rgba(201,168,76,.07) 0%,transparent 70%)",
                    pointerEvents:"none",
                  }}/>
                )}

                {/* Badge */}
                {p.badge && (
                  <span style={{
                    display:"inline-block", marginBottom:"14px",
                    padding:"3px 12px",
                    background:`${p.badgeColor}22`,
                    border:`1px solid ${p.badgeColor}55`,
                    color: p.badgeColor,
                    fontSize:".62rem", fontFamily:"'Cinzel',serif",
                    letterSpacing:".15em", textTransform:"uppercase",
                    width:"fit-content",
                  }}>
                    {p.badge}
                  </span>
                )}

                <h3 className="f-display" style={{ color:"#F0EAD8", fontSize:"1.15rem", fontWeight:700, marginBottom:"6px" }}>
                  {p.title}
                </h3>
                <p style={{ color:"#DEBE5C", fontSize:".78rem", fontFamily:"'Cinzel',serif", letterSpacing:".1em", marginBottom:"14px" }}>
                  {p.sub}
                </p>

                <p className="f-serif" style={{ color:"#8A8A8A", fontSize:"1rem", lineHeight:1.75, marginBottom:"18px", flex:1 }}>
                  {p.desc}
                </p>

                {/* Tags */}
                <div style={{ display:"flex", flexWrap:"wrap", gap:"7px", marginBottom:"20px" }}>
                  {p.tags.map(t => (
                    <span key={t} style={{
                      padding:"4px 11px",
                      background:"rgba(201,168,76,.07)",
                      border:"1px solid rgba(201,168,76,.18)",
                      color:"#DEBE5C", fontSize:".68rem",
                      letterSpacing:".08em",
                    }}>
                      {t}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div style={{ display:"flex", gap:"12px" }}>
                  <a href={p.github} style={{ display:"flex", alignItems:"center", gap:"6px", color:"#8A8A8A",
                    fontSize:".75rem", textDecoration:"none", letterSpacing:".06em",
                    fontFamily:"'Cinzel',serif", transition:"color .25s" }}
                    onMouseEnter={e=>e.currentTarget.style.color="#DEBE5C"}
                    onMouseLeave={e=>e.currentTarget.style.color="#8A8A8A"}
                  >
                    <Github size={14}/> GitHub
                  </a>
                  {p.live && (
                    <a href={p.live} style={{ display:"flex", alignItems:"center", gap:"6px", color:"#8A8A8A",
                      fontSize:".75rem", textDecoration:"none", letterSpacing:".06em",
                      fontFamily:"'Cinzel',serif", transition:"color .25s" }}
                      onMouseEnter={e=>e.currentTarget.style.color="#DEBE5C"}
                      onMouseLeave={e=>e.currentTarget.style.color="#8A8A8A"}
                    >
                      <ExternalLink size={14}/> Live Demo
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div style={{ padding:"0 5%" }}><div className="gold-line"/></div>

      {/* ────────────────── TIMELINE ────────────────── */}
      <section id="timeline" style={{ padding:"110px 5%", background:"#05050A" }}>
        <div style={{ maxWidth:"900px", margin:"0 auto" }}>
          <div className="reveal">
            <Ornament label="THE JOURNEY" sub="TIMELINE"/>
          </div>

          <div style={{ position:"relative", paddingBottom:"20px" }}>
            {/* Center vertical line */}
            <div className="tl-center" style={{
              position:"absolute", left:"50%", top:0, bottom:0, width:"1px",
              background:"linear-gradient(180deg,transparent,rgba(201,168,76,.35) 8%,rgba(201,168,76,.35) 92%,transparent)",
              transform:"translateX(-50%)",
            }}/>

            {TIMELINE.map((item, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div key={i} className={`reveal d${(i%4)+1}`} style={{
                  display:"flex", justifyContent: isLeft ? "flex-start" : "flex-end",
                  marginBottom:"48px", position:"relative",
                }}>
                  {/* Dot */}
                  <div className="tl-dot" style={{
                    position:"absolute", left:"50%", top:"22px",
                    transform:"translateX(-50%)",
                    width:"14px", height:"14px", borderRadius:"50%",
                    background:"#DEBE5C",
                    border:"3px solid #05050A",
                    boxShadow:"0 0 12px rgba(201,168,76,.5)",
                    zIndex:2,
                  }}/>

                  {/* Card */}
                  <div className={`tl-${isLeft ? "left" : "right"}`}
                    style={{
                      width:"calc(50% - 36px)",
                      padding:"22px",
                      background:"linear-gradient(135deg,#0E0E1A,#121220)",
                      border:"1px solid rgba(201,168,76,.14)",
                      textAlign: isLeft ? "right" : "left",
                    }}
                  >
                    {/* Year badge */}
                    <span style={{
                      display:"inline-block", padding:"3px 12px", marginBottom:"10px",
                      background: item.type==="future" ? "rgba(201,168,76,.05)" : "rgba(201,168,76,.1)",
                      border:"1px solid rgba(201,168,76,.25)",
                      color:"#DEBE5C", fontSize:".65rem",
                      fontFamily:"'Cinzel',serif", letterSpacing:".2em",
                    }}>
                      {item.year}
                    </span>

                    <div style={{ display:"flex", alignItems:"center", gap:"8px",
                      justifyContent: isLeft ? "flex-end" : "flex-start",
                      marginBottom:"6px" }}>
                      {!isLeft && <item.Icon size={14} color="#DEBE5C"/>}
                      <h4 className="f-display" style={{ color:"#F0EAD8", fontSize:".95rem", fontWeight:600 }}>
                        {item.title}
                      </h4>
                      {isLeft && <item.Icon size={14} color="#DEBE5C"/>}
                    </div>

                    <p style={{ color:"#DEBE5C", fontSize:".72rem", fontFamily:"'Cinzel',serif",
                      letterSpacing:".1em", marginBottom:"10px", opacity:.8 }}>
                      {item.org}
                    </p>
                    <p className="f-serif" style={{ color:"#7A7A7A", fontSize:".95rem", lineHeight:1.75 }}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <div style={{ padding:"0 5%" }}><div className="gold-line"/></div>

      {/* ────────────────── CERTS ────────────────── */}
      <section id="certs" style={{ padding:"110px 5%", background:"#07070E" }}>
        <div style={{ maxWidth:"1100px", margin:"0 auto" }}>
          <div className="reveal">
            <Ornament label="THE CITADEL" sub="CERTIFICATIONS"/>
          </div>

          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:"20px" }}>
            {CERTS.map((c, i) => (
              <div key={c.title} className={`cert-card reveal d${(i%4)+1}`}
                style={{
                  background:"linear-gradient(145deg,#120E05,#1A1508,#120E05)",
                  border:"1px solid rgba(120,90,20,.35)",
                  padding:"26px",
                  position:"relative", overflow:"hidden",
                }}
              >
                {/* Parchment texture */}
                <div style={{
                  position:"absolute", inset:0, opacity:.04,
                  backgroundImage:"repeating-linear-gradient(45deg,#DEBE5C 0,#DEBE5C 1px,transparent 0,transparent 50%)",
                  backgroundSize:"18px 18px",
                  pointerEvents:"none",
                }}/>

                {/* Wax seal icon */}
                <div style={{
                  position:"absolute", top:"14px", right:"14px",
                  width:"30px", height:"30px", borderRadius:"50%",
                  background:"radial-gradient(circle,rgba(201,168,76,.2),rgba(201,168,76,.05))",
                  border:"1px solid rgba(201,168,76,.25)",
                  display:"flex", alignItems:"center", justifyContent:"center",
                }}>
                  <Award size={13} color="#DEBE5C" opacity=".7"/>
                </div>

                <div style={{ display:"flex", alignItems:"center", gap:"10px", marginBottom:"14px" }}>
                  <span style={{ color:"#DEBE5C", fontSize:"1.4rem" }}>✦</span>
                  <span className="f-display" style={{ color:"#DEBE5C", fontSize:".62rem", letterSpacing:".2em", textTransform:"uppercase" }}>
                    Certified
                  </span>
                </div>

                <h3 className="f-display" style={{ color:"#F0EAD8", fontSize:".95rem", fontWeight:600,
                  letterSpacing:".04em", marginBottom:"8px", lineHeight:1.4 }}>
                  {c.title}
                </h3>
                <p style={{ color:"#8A7A5A", fontSize:".82rem", marginBottom:"12px" }}>{c.org}</p>

                <div style={{
                  display:"flex", justifyContent:"space-between", alignItems:"center",
                  paddingTop:"12px", borderTop:"1px solid rgba(201,168,76,.1)",
                }}>
                  <div style={{ display:"flex", alignItems:"center", gap:"6px" }}>
                    <Calendar size={12} color="#5A5040"/>
                    <span style={{ color:"#5A5040", fontSize:".75rem" }}>{c.year}</span>
                  </div>
                  <span style={{ color:"#DEBE5C", fontSize:".65rem", fontFamily:"'Cinzel',serif",
                    letterSpacing:".15em", opacity:.7 }}>
                    ✦ VERIFIED
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div style={{ padding:"0 5%" }}><div className="gold-line"/></div>

      {/* ────────────────── CONTACT ────────────────── */}
      <section id="contact" style={{ padding:"110px 5%", background:"#05050A" }}>
        <div style={{ maxWidth:"1100px", margin:"0 auto" }}>
          <div className="reveal">
            <Ornament label="RAVEN NETWORK" sub="GET IN TOUCH"/>
          </div>

          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:"48px" }}>
            {/* Info */}
            <div className="reveal d1">
              <p className="f-serif" style={{ color:"#8A8A8A", fontSize:"1.05rem", lineHeight:1.85, marginBottom:"36px" }}>
                Seeking internship opportunities in Mobile Application Development, AI, IoT, and Intelligent Automation — open to applying technical skills toward impactful software solutions.
              </p>

              {/* Links */}
              {[
                { Icon:Mail, label:"Email", val:"mathew96jibin@gmail.com", href:"mailto:mathew96jibin@gmail.com" },
                { Icon:Send, label:"Phone", val:"+91 96006 72819", href:"tel:+919600672819" },
                { Icon:Linkedin, label:"LinkedIn", val:"https://www.linkedin.com/in/jibinmathew5", href:"https://www.linkedin.com/in/jibinmathew5" },
                { Icon:Github, label:"GitHub", val:"https://github.com/JibinMathewB", href:"https://github.com/JibinMathewB" },
              ].map(({ Icon, label, val, href }) => (
                <a key={label} href={href}
                  style={{
                    display:"flex", alignItems:"center", gap:"16px",
                    padding:"16px 20px", marginBottom:"12px",
                    background:"rgba(255,255,255,.025)",
                    border:"1px solid rgba(201,168,76,.12)",
                    textDecoration:"none",
                    transition:"border-color .3s,background .3s",
                  }}
                  onMouseEnter={e=>{ e.currentTarget.style.borderColor="rgba(201,168,76,.4)"; e.currentTarget.style.background="rgba(201,168,76,.05)"; }}
                  onMouseLeave={e=>{ e.currentTarget.style.borderColor="rgba(201,168,76,.12)"; e.currentTarget.style.background="rgba(255,255,255,.025)"; }}
                >
                  <div style={{ width:"38px", height:"38px", borderRadius:"50%",
                    background:"rgba(201,168,76,.1)", border:"1px solid rgba(201,168,76,.25)",
                    display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                    <Icon size={16} color="#DEBE5C"/>
                  </div>
                  <div>
                    <p style={{ color:"#DEBE5C", fontSize:".65rem", fontFamily:"'Cinzel',serif",
                      letterSpacing:".15em", textTransform:"uppercase", marginBottom:"2px" }}>
                      {label}
                    </p>
                    <p style={{ color:"#8A8A8A", fontSize:".85rem" }}>{val}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Form */}
            <div className="reveal d2">
              <form onSubmit={handleForm} style={{ display:"flex", flexDirection:"column", gap:"16px" }}>
                <div>
                  <label style={{ display:"block", color:"#5A5A5A", fontSize:".68rem",
                    fontFamily:"'Cinzel',serif", letterSpacing:".18em", textTransform:"uppercase", marginBottom:"8px" }}>
                    Your Name
                  </label>
                  <input
                    className="f-input"
                    type="text" required
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={e=>setFormData({...formData,name:e.target.value})}
                  />
                </div>
                <div>
                  <label style={{ display:"block", color:"#5A5A5A", fontSize:".68rem",
                    fontFamily:"'Cinzel',serif", letterSpacing:".18em", textTransform:"uppercase", marginBottom:"8px" }}>
                    Email Address
                  </label>
                  <input
                    className="f-input"
                    type="email" required
                    placeholder="email@company.com"
                    value={formData.email}
                    onChange={e=>setFormData({...formData,email:e.target.value})}
                  />
                </div>
                <div>
                  <label style={{ display:"block", color:"#5A5A5A", fontSize:".68rem",
                    fontFamily:"'Cinzel',serif", letterSpacing:".18em", textTransform:"uppercase", marginBottom:"8px" }}>
                    Message
                  </label>
                  <textarea
                    className="f-input"
                    required rows={5}
                    placeholder="Your message..."
                    value={formData.message}
                    onChange={e=>setFormData({...formData,message:e.target.value})}
                    style={{ resize:"vertical", minHeight:"130px" }}
                  />
                </div>

                <button type="submit" className="btn-gold" style={{ marginTop:"4px", justifyContent:"center" }}>
                  {sent ? (
                    <><span>✦</span> Message Sent</>
                  ) : (
                    <><Send size={14}/> Send Raven</>
                  )}
                </button>

                {sent && (
                  <p style={{ color:"#DEBE5C", fontSize:".78rem", textAlign:"center",
                    fontFamily:"'Cinzel',serif", letterSpacing:".1em", opacity:.8 }}>
                    ✦ Your raven is on its way ✦
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ────────────────── FOOTER ────────────────── */}
      <footer style={{
        padding:"36px 5%",
        background:"#030308",
        borderTop:"1px solid rgba(201,168,76,.1)",
        textAlign:"center",
      }}>
        <div className="gold-line" style={{ marginBottom:"28px" }}/>
        <p className="f-display" style={{ color:"#DEBE5C", fontSize:"1.2rem", fontWeight:700,
          letterSpacing:".2em", marginBottom:"8px" }}>
          JIBIN B MATHEW
        </p>
        <p style={{ color:"#3A3A3A", fontSize:".78rem", letterSpacing:".12em", textTransform:"uppercase",
          marginBottom:"22px", fontFamily:"'Cinzel',serif" }}>
          Software Developer · Python Enthusiast · Chengalpattu, India
        </p>
        <div style={{ display:"flex", justifyContent:"center", gap:"20px", marginBottom:"26px" }}>
          {[
            { Icon:Github,   href:"https://github.com/JibinMathewB" },
            { Icon:Linkedin, href:"https://www.linkedin.com/in/jibinmathew5" },
            { Icon:Mail,     href:"mailto:mathew96jibin@gmail.com" },
          ].map(({ Icon, href }) => (
            <a key={href} href={href}
              style={{ width:"36px", height:"36px", borderRadius:"50%",
                background:"rgba(201,168,76,.06)", border:"1px solid rgba(201,168,76,.18)",
                display:"flex", alignItems:"center", justifyContent:"center",
                color:"#5A5A5A", textDecoration:"none",
                transition:"color .25s,border-color .25s,background .25s" }}
              onMouseEnter={e=>{ e.currentTarget.style.color="#DEBE5C"; e.currentTarget.style.borderColor="rgba(201,168,76,.5)"; e.currentTarget.style.background="rgba(201,168,76,.12)"; }}
              onMouseLeave={e=>{ e.currentTarget.style.color="#5A5A5A"; e.currentTarget.style.borderColor="rgba(201,168,76,.18)"; e.currentTarget.style.background="rgba(201,168,76,.06)"; }}
            >
              <Icon size={15}/>
            </a>
          ))}
        </div>
        <p style={{ color:"#2A2A2A", fontSize:".72rem", letterSpacing:".1em" }}>
          © 2026 JIBIN B MATHEW · All rights reserved
        </p>
        <p style={{ color:"#1E1E1E", fontSize:".62rem", letterSpacing:".06em", marginTop:"6px",
          fontFamily:"'Cinzel',serif" }}>
          ✦ Built with precision · Deployed with purpose ✦
        </p>
      </footer>
    </div>
  );
}
