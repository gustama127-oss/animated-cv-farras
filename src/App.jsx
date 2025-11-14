// src/App.jsx
import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Particles from "react-tsparticles";
import {
  FaInstagram,
  FaTiktok,
  FaEnvelope,
  FaPhone,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaMoon,
  FaSun,
  FaPlay,
  FaPause,
  FaDownload,
  FaWhatsapp,
  FaChevronUp,
  FaTerminal,
  FaComments,
  FaTimes,
} from "react-icons/fa";

/*
  Ultra-Full App.jsx
  - All features included (dark auto, scrollspy, preloader, particles, audio player, testimonials, AI chat, dev panel, scroll-top, web3forms)
  - Paste into src/App.jsx
  - Needs Tailwind for exact styling (works without but less pretty)
*/

function useTyping(words = [], speed = 120, pause = 1200) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [blink, setBlink] = useState(true);
  const [reverse, setReverse] = useState(false);

  useEffect(() => {
    if (!words.length) return;
    if (subIndex === words[index].length + 1 && !reverse) {
      const timeout = setTimeout(() => setReverse(true), pause);
      return () => clearTimeout(timeout);
    }
    if (subIndex === 0 && reverse) {
      const timeout = setTimeout(() => {
        setReverse(false);
        setIndex((i) => (i + 1) % words.length);
      }, 200);
      return () => clearTimeout(timeout);
    }

    const timeout = setTimeout(() => {
      setSubIndex((s) => s + (reverse ? -1 : 1));
    }, reverse ? speed / 2 : speed);

    const blinkTimer = setInterval(() => setBlink((b) => !b), 500);
    return () => {
      clearTimeout(timeout);
      clearInterval(blinkTimer);
    };
  }, [subIndex, index, reverse, words, speed, pause]);

  return { text: words[index].slice(0, subIndex), blink };
}

export default function App() {
  // -------------------------
  // Data
  // -------------------------
  const skills = [
    { name: "HTML", level: 90, icon: <FaHtml5 className="text-teal-400" /> },
    { name: "CSS", level: 85, icon: <FaCss3Alt className="text-blue-400" /> },
    { name: "JavaScript", level: 80, icon: <FaJs className="text-yellow-400" /> },
    { name: "React", level: 75, icon: <FaReact className="text-cyan-400" /> },
    { name: "Tailwind CSS", level: 70, icon: <FaCss3Alt className="text-teal-500" /> },
  ];

  const education = [
    { year: "2025", school: "SMA IPS", degree: "Lulus Sekolah" },
    { year: "2025 - Sekarang", school: "Universitas XYZ", degree: "S1 Informatika" },
  ];

  const experience = [
    { year: "2023", role: "Waiters", company: "Resto ABC" },
    { year: "2024", role: "Admin", company: "Resto XYZ" },
    { year: "2025", role: "Frontend Intern", company: "Dev Studios" },
  ];

  const certificates = [
    {
      title: "Certificate of Completion — Web Development",
      year: "2024",
      issuer: "Bootcamp Web Academy",
      image: "/certificate-farras.png",
    },
  ];

  const portfolio = [
    { id: "a", title: "Project A - Landing Page", category: "Web", img: "/proj-a.png", live: "#" },
    { id: "b", title: "Project B - UI Kit", category: "UI/UX", img: "/proj-b.png", live: "#" },
  ];

  const testimonials = [
    { name: "Dosen A", text: "Farras memiliki etos kerja tinggi dan cepat belajar." },
    { name: "Rekan Proyek", text: "Kerja sama baik, hasil rapi dan cepat." },
    { name: "Klien Freelance", text: "Design-nya sangat bersih dan user-friendly." },
  ];

  // -------------------------
  // Refs & states
  // -------------------------
  const aboutRef = useRef(null);
  const skillsRef = useRef(null);
  const educationRef = useRef(null);
  const expRef = useRef(null);
  const portfolioRef = useRef(null);
  const certRef = useRef(null);
  const commentRef = useRef(null);
  const contactRef = useRef(null);

  const sections = [
    { id: "about", label: "About", ref: aboutRef },
    { id: "skills", label: "Skills", ref: skillsRef },
    { id: "education", label: "Education", ref: educationRef },
    { id: "experience", label: "Experience", ref: expRef },
    { id: "portfolio", label: "Portfolio", ref: portfolioRef },
    { id: "certificates", label: "Certificates", ref: certRef },
    { id: "comment", label: "Comment", ref: commentRef },
    { id: "contact", label: "Contact", ref: contactRef },
  ];

  const [started, setStarted] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [showCertIndex, setShowCertIndex] = useState(null);
  const [showProject, setShowProject] = useState(null);
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState("about");
  const [loading, setLoading] = useState(true);
  const [devPanelOpen, setDevPanelOpen] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // comments
  const [comment, setComment] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  // typing effect
  const { text: typedText, blink } = useTyping(
    ["Web Developer", "UI/UX Enthusiast", "Frontend Engineer", "Student at Universitas XYZ"],
    100,
    1000
  );

  // -------------------------
  // Effects
  // -------------------------
  useEffect(() => {
    // theme follow OS
    const mq = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)");
    if (mq) setDarkMode(mq.matches);
    const mqHandler = (e) => setDarkMode(e.matches);
    mq && mq.addEventListener && mq.addEventListener("change", mqHandler);
    // preloader
    const pre = setTimeout(() => setLoading(false), 700);
    // testimonial auto
    const t = setInterval(() => setTestimonialIndex((i) => (i + 1) % testimonials.length), 4500);
    // scroll-to-top listener
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", onScroll);

    // dev panel keyboard (Ctrl + D)
    const keyHandler = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "d") {
        e.preventDefault();
        setDevPanelOpen((s) => !s);
      }
    };
    window.addEventListener("keydown", keyHandler);

    return () => {
      clearTimeout(pre);
      clearInterval(t);
      window.removeEventListener("scroll", onScroll);
      mq && mq.removeEventListener && mq.removeEventListener("change", mqHandler);
      window.removeEventListener("keydown", keyHandler);
    };
  }, []);

  // scroll progress & spy
  const { scrollYProgress } = useScroll();
  const progress = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  useEffect(() => {
    const obsOptions = { root: null, rootMargin: "0px", threshold: 0.45 };
    const observers = [];
    sections.forEach((s) => {
      if (!s.ref.current) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActive(s.id);
          });
        },
        obsOptions
      );
      obs.observe(s.ref.current);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [sections]);

  // -------------------------
  // Audio controls
  // -------------------------
  const toggleAudio = () => {
    const audio = document.getElementById("bg-music");
    if (!audio) return;
    if (audioPlaying) {
      audio.pause();
      setAudioPlaying(false);
    } else {
      audio.play().catch(() => {});
      setAudioPlaying(true);
    }
  };
  const startSite = () => {
    setStarted(true);
    const audio = document.getElementById("bg-music");
    if (audio) audio.play().then(() => setAudioPlaying(true)).catch(() => {});
  };

  // -------------------------
  // Web3Forms comment submit
  // -------------------------
  const WEB3FORMS_KEY = "34642c63-604f-43c8-8a61-480989173b6f";
  const handleCommentChange = (e) => setComment((c) => ({ ...c, [e.target.name]: e.target.value }));

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!comment.name || !comment.email || !comment.message) return alert("Mohon isi semua kolom.");
    setSending(true);
    try {
      const formData = new FormData();
      formData.append("access_key", WEB3FORMS_KEY);
      formData.append("subject", "New comment from CV website");
      formData.append("from_name", comment.name);
      formData.append("email", comment.email);
      formData.append("message", comment.message);
      formData.append("to", "gustama127@gmail.com");

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        alert("Pesan berhasil dikirim! Cek Gmail kamu.");
        setComment({ name: "", email: "", message: "" });
      } else {
        console.error(data);
        alert("Gagal mengirim. Coba lagi nanti.");
      }
    } catch (err) {
      console.error(err);
      alert("Terjadi kesalahan jaringan. Coba lagi.");
    } finally {
      setSending(false);
    }
  };

  // -------------------------
  // Portfolio filter
  // -------------------------
  const filtered = portfolio.filter((p) => filter === "All" || p.category === filter);

  // -------------------------
  // Simple offline AI assistant (rules-based)
  // -------------------------
  const faq = [
    { q: "siapa kamu", a: "Saya Farras, mahasiswa Informatika dan web developer." },
    { q: "skill", a: "Saya fokus ke HTML, CSS, JavaScript, React, dan Tailwind." },
    { q: "kontak", a: "Email: gustama127@gmail.com — WA: 085803107652" },
    { q: "lowongan", a: "Saya terbuka untuk magang dan freelance. Kirim pesan melalui form." },
  ];
  const [chatMessages, setChatMessages] = useState([{ from: "bot", text: "Halo! Tanyakan sesuatu tentang saya." }]);
  const [chatInput, setChatInput] = useState("");
  const handleChatSend = () => {
    if (!chatInput.trim()) return;
    setChatMessages((m) => [...m, { from: "me", text: chatInput }]);
    const query = chatInput.toLowerCase();
    const matched = faq.find((f) => query.includes(f.q));
    setTimeout(() => {
      setChatMessages((m) => [...m, { from: "bot", text: matched ? matched.a : "Maaf, saya belum tahu jawaban itu — coba kirim pesan lewat form." }]);
    }, 600);
    setChatInput("");
  };

  // -------------------------
  // Cursor-following parallax background (works on mouse + touch)
  // -------------------------
  const parallaxRef = useRef(null);
  useEffect(() => {
    const el = parallaxRef.current;
    if (!el) return;
    const circles = Array.from(el.querySelectorAll("[data-parallax]"));
    const onMove = (x, y) => {
      const rect = el.getBoundingClientRect();
      const cx = x - rect.left - rect.width / 2;
      const cy = y - rect.top - rect.height / 2;
      circles.forEach((c) => {
        const depth = parseFloat(c.getAttribute("data-depth") || "0.05");
        const tx = cx * depth;
        const ty = cy * depth;
        c.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      });
    };
    const mouseMove = (e) => onMove(e.clientX, e.clientY);
    const touchMove = (e) => {
      if (e.touches && e.touches[0]) onMove(e.touches[0].clientX, e.touches[0].clientY);
    };
    window.addEventListener("mousemove", mouseMove);
    window.addEventListener("touchmove", touchMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", mouseMove);
      window.removeEventListener("touchmove", touchMove);
    };
  }, []);

  // -------------------------
  // Helpers
  // -------------------------
  const scrollTo = (ref) => ref.current?.scrollIntoView({ behavior: "smooth" });
  const printCV = () => window.print();

  // -------------------------
  // Small variants
  // -------------------------
  const sectionVariants = { hidden: { opacity: 0, y: 30, filter: "blur(4px)" }, visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8 } } };

  // -------------------------
  // Render
  // -------------------------
  return (
    <div className={darkMode ? "min-h-screen bg-slate-900 text-white" : "min-h-screen bg-white text-slate-900"}>
      <audio id="bg-music" src="/audio/DOA.mp3" loop preload="auto" />

      {/* Parallax background circles */}
      <div ref={parallaxRef} className="absolute inset-0 pointer-events-none -z-20">
        <div data-parallax data-depth="0.03" className="absolute w-96 h-96 rounded-full bg-gradient-to-tr from-teal-700/10 to-transparent blur-3xl top-10 left-8" />
        <div data-parallax data-depth="0.06" className="absolute w-72 h-72 rounded-full bg-gradient-to-tr from-cyan-700/10 to-transparent blur-3xl bottom-44 right-12" />
        <div data-parallax data-depth="0.02" className="absolute w-80 h-80 rounded-full bg-gradient-to-tr from-indigo-700/8 to-transparent blur-3xl bottom-10 left-1/3" />
      </div>

      {/* Preloader */}
      {loading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
            <div className="w-36 h-36 rounded-full border-4 border-teal-500/40 flex items-center justify-center mb-4 shadow-xl">
              <img src="/farras.png" alt="farras" className="w-28 h-28 rounded-full object-cover" />
            </div>
            <h1 className="text-3xl font-serif font-bold">Farras Arta Gustama</h1>
            <p className="text-slate-300 mt-2">Preparing portfolio...</p>
          </motion.div>
        </div>
      )}

      {/* Small controls */}
      <div className="fixed z-50 left-4 top-4 flex items-center gap-2">
        <button onClick={() => setDarkMode((s) => !s)} className="p-2 rounded-full bg-slate-800/60 hover:scale-105 transition" title="Toggle theme">
          {darkMode ? <FaSun className="text-yellow-300" /> : <FaMoon className="text-slate-800" />}
        </button>
        <button onClick={toggleAudio} className="p-2 rounded-full bg-slate-800/60 hover:scale-105 transition" title="Play / Pause music">
          {audioPlaying ? <FaPause /> : <FaPlay />}
        </button>
        <button onClick={printCV} className="p-2 rounded-full bg-teal-600 hover:bg-teal-500 transition text-white" title="Download / Print CV">
          <FaDownload />
        </button>
        <button onClick={() => setShowChat((s) => !s)} className="p-2 rounded-full bg-slate-800/60 hover:scale-105 transition" title="Chat assistant">
          <FaComments />
        </button>
        <button onClick={() => setDevPanelOpen((s) => !s)} className="p-2 rounded-full bg-slate-800/60 hover:scale-105 transition" title="Dev panel (Ctrl+D)">
          <FaTerminal />
        </button>
      </div>

      {/* Progress */}
      <motion.div style={{ scaleX: progress }} className="fixed left-0 top-0 origin-left h-1 bg-teal-400 z-40" />

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-slate-900/60 backdrop-blur border-b border-slate-700">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-2xl font-serif">Farras</div>
            <div className="hidden md:flex items-center gap-2 text-sm text-slate-300">
              {sections.map((s) => (
                <button key={s.id} onClick={() => scrollTo(s.ref)} className={`px-2 py-1 rounded ${active === s.id ? "text-teal-400 font-semibold" : "hover:text-teal-400"}`}>
                  {s.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-xs text-slate-400 hidden md:block">Halo! cek portofolio saya</div>
            <div className="md:hidden flex gap-2">
              <button onClick={() => scrollTo(aboutRef)} className="p-2 rounded bg-slate-800/60">Home</button>
            </div>
          </div>
        </div>
      </nav>

      {/* Particles - hero (only after started to reduce load) */}
      {started && (
        <div className="absolute inset-0 -z-10">
          <Particles
            options={{
              fpsLimit: 60,
              particles: {
                number: { value: 45 },
                color: { value: darkMode ? "#14b8a6" : "#0ea5e9" },
                opacity: { value: 0.22 },
                size: { value: 2 },
                move: { enable: true, speed: 0.4 },
                links: { enable: false },
              },
            }}
          />
        </div>
      )}

      {/* Hero */}
      {!started ? (
        <div className="min-h-screen flex items-center justify-center px-4">
          <motion.div className="text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <img src="/farras.png" alt="farras" className="mx-auto w-36 h-36 rounded-full border-4 border-teal-500 object-cover shadow-lg mb-6" />
            <h1 className="text-4xl md:text-5xl font-serif font-bold">Farras Arta Gustama</h1>
            <p className="text-slate-300 mt-2 italic">“Dream Over Anything”</p>
            <p className="mt-3 text-lg">
              <span className="text-teal-400 font-semibold"> {typedText} </span>
              <span className="inline-block">{blink ? "|" : " "}</span>
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <button onClick={startSite} className="px-6 py-3 bg-teal-600 hover:bg-teal-500 rounded-2xl font-semibold">START CV</button>
              <button onClick={() => setDarkMode((s) => !s)} className="px-6 py-3 rounded-2xl border border-slate-600">Theme</button>
            </div>
          </motion.div>
        </div>
      ) : (
        <main className="pt-24">
          {/* About */}
          <motion.section ref={aboutRef} initial="hidden" animate="visible" variants={sectionVariants} className="py-16 px-4">
            <div className="max-w-4xl mx-auto text-center">
              <img src="/farras.png" alt="farras" className="mx-auto w-36 h-36 rounded-full border-4 border-teal-500 object-cover shadow-lg mb-6" />
              <h2 className="text-3xl md:text-4xl font-serif font-bold">Halo, Saya <span className="text-teal-400">Farras Arta Gustama</span></h2>
              <p className="mt-3 text-slate-300 max-w-2xl mx-auto">Mahasiswa Informatika dari Semarang — fokus ke Web Modern, UI/UX, dan Animasi Interaktif.</p>
              <div className="mt-6 flex justify-center gap-3">
                <button onClick={() => scrollTo(skillsRef)} className="bg-teal-600 px-4 py-2 rounded-xl">Lihat Skills</button>
                <button onClick={() => scrollTo(certRef)} className="px-4 py-2 rounded-xl border border-slate-600">Sertifikat</button>
              </div>
            </div>
          </motion.section>

          {/* Skills */}
          <motion.section ref={skillsRef} className="py-12 px-4">
            <div className="max-w-5xl mx-auto bg-slate-800/70 p-6 rounded-xl border border-slate-700">
              <h3 className="text-2xl font-serif font-bold text-teal-400 mb-4 text-center">Skills</h3>
              <div className="grid gap-4">
                {skills.map((s, i) => (
                  <motion.div key={s.name} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="p-3 bg-slate-700 rounded-lg transform hover:scale-[1.01] transition">
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center gap-3">{s.icon}<span className="font-semibold">{s.name}</span></div>
                      <div className="text-slate-300">{s.level}%</div>
                    </div>
                    <div className="h-3 bg-slate-600 rounded-full overflow-hidden">
                      <motion.div initial={{ width: 0 }} whileInView={{ width: `${s.level}%` }} transition={{ duration: 1.2 }} className="h-3 bg-gradient-to-r from-teal-500 to-cyan-400" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>

          {/* Education */}
          <motion.section ref={educationRef} className="py-12 px-4">
            <div className="max-w-5xl mx-auto">
              <h3 className="text-2xl font-serif font-bold text-teal-400 mb-4 text-center">Pendidikan</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {education.map((ed) => (
                  <motion.div key={ed.school} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} className="p-4 bg-slate-800/70 rounded-lg border border-slate-700">
                    <p className="font-semibold text-teal-400">{ed.school}</p>
                    <p className="text-slate-300">{ed.degree}</p>
                    <p className="text-slate-400 italic">{ed.year}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>

          {/* Experience / Timeline */}
          <motion.section ref={expRef} className="py-12 px-4">
            <div className="max-w-5xl mx-auto">
              <h3 className="text-2xl font-serif font-bold text-teal-400 mb-6 text-center">Riwayat & Pengalaman</h3>
              <div className="relative pl-8">
                <div className="absolute left-3 top-0 bottom-0 w-1 bg-teal-500/30 rounded"></div>
                <div className="space-y-6">
                  {experience.map((ex, i) => (
                    <motion.div key={i} initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }} whileInView={{ opacity: 1, x: 0 }} className="relative bg-slate-800/70 p-4 rounded-lg border border-slate-700">
                      <div className="absolute -left-6 top-4 w-4 h-4 bg-teal-500 rounded-full shadow" />
                      <h4 className="text-lg font-semibold text-teal-400">{ex.role}</h4>
                      <p className="text-slate-300">{ex.company}</p>
                      <p className="text-slate-400 italic">{ex.year}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.section>

          {/* Portfolio + Filter (3D-ish hover) */}
          <motion.section ref={portfolioRef} className="py-12 px-4">
            <div className="max-w-6xl mx-auto">
              <h3 className="text-2xl font-serif font-bold text-teal-400 mb-4 text-center">Portfolio</h3>
              <div className="flex justify-center gap-3 mb-6">
                {["All", "Web", "UI/UX"].map((f) => (
                  <button key={f} onClick={() => setFilter(f)} className={`px-3 py-1 rounded ${filter === f ? "bg-teal-600 text-white" : "bg-slate-700"}`}>
                    {f}
                  </button>
                ))}
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {filtered.map((p) => (
                  <motion.div key={p.id} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} className="bg-slate-800/70 rounded-lg border border-slate-700 overflow-hidden transform hover:scale-[1.02] hover:rotate-[0.4deg] transition">
                    <div className="h-44 flex items-center justify-center bg-gradient-to-b from-slate-700 to-slate-800">
                      <img src={p.img} alt={p.title} className="max-h-36 object-contain" />
                    </div>
                    <div className="p-4">
                      <p className="font-semibold">{p.title}</p>
                      <p className="text-slate-400 text-sm">{p.category}</p>
                      <div className="mt-3 flex gap-2">
                        <button onClick={() => setShowProject(p.id)} className="px-3 py-1 rounded bg-slate-700">Preview</button>
                        <a href={p.live} className="px-3 py-1 rounded bg-teal-600 text-white">Live</a>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Project modal */}
              {showProject && (
                <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center" onClick={() => setShowProject(null)}>
                  <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white max-w-3xl w-full rounded-lg overflow-hidden" onClick={(e) => e.stopPropagation()}>
                    <div className="p-4 bg-slate-900 text-white flex justify-between items-center">
                      <div>{portfolio.find((x) => x.id === showProject)?.title}</div>
                      <button onClick={() => setShowProject(null)}><FaTimes /></button>
                    </div>
                    <div className="p-6">
                      <img src={portfolio.find((x) => x.id === showProject)?.img} alt="preview" className="w-full object-contain" />
                      <p className="mt-4 text-slate-700">Deskripsi singkat proyek (contoh). Stack: React, Tailwind, Framer Motion.</p>
                    </div>
                    <div className="p-4 flex justify-end gap-2">
                      <a href={portfolio.find((x) => x.id === showProject)?.live} className="px-4 py-2 bg-teal-600 text-white rounded">Live</a>
                    </div>
                  </motion.div>
                </div>
              )}
            </div>
          </motion.section>

          {/* Certificates */}
          <motion.section ref={certRef} className="py-12 px-4">
            <div className="max-w-6xl mx-auto">
              <h3 className="text-2xl font-serif font-bold text-teal-400 mb-4 text-center">Sertifikat</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {certificates.map((c, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} className="bg-slate-800/70 p-4 rounded-lg border border-slate-700">
                    <p className="font-semibold text-teal-400">{c.title}</p>
                    <p className="text-slate-300">{c.issuer}</p>
                    <p className="text-slate-400 italic">{c.year}</p>
                    <div className="mt-4 flex gap-2">
                      <button onClick={() => setShowCertIndex(i)} className="px-3 py-1 rounded bg-slate-700">Preview</button>
                      <a href={c.image} download className="px-3 py-1 rounded bg-teal-600 text-white">Download</a>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Cert modal */}
              {showCertIndex !== null && certificates[showCertIndex] && (
                <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center" onClick={() => setShowCertIndex(null)}>
                  <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white rounded-lg overflow-hidden max-w-3xl w-full" onClick={(e) => e.stopPropagation()}>
                    <div className="p-4 bg-slate-900 text-white flex justify-between items-center">
                      <div>{certificates[showCertIndex].title}</div>
                      <button onClick={() => setShowCertIndex(null)}><FaTimes /></button>
                    </div>
                    <div className="p-6 bg-gray-100 flex justify-center">
                      <img src={certificates[showCertIndex].image} alt="cert" className="max-h-[70vh] object-contain" />
                    </div>
                    <div className="p-4 flex justify-end">
                      <a href={certificates[showCertIndex].image} download className="px-4 py-2 bg-teal-600 text-white rounded">Download</a>
                    </div>
                  </motion.div>
                </div>
              )}
            </div>
          </motion.section>

          {/* Comment form (Web3Forms) */}
          <motion.section ref={commentRef} className="py-12 px-4">
            <div className="max-w-4xl mx-auto bg-slate-800/70 p-6 rounded-lg border border-slate-700">
              <h3 className="text-2xl font-serif font-bold text-teal-400 mb-4 text-center">Kirim Komentar</h3>
              <form onSubmit={handleCommentSubmit} className="grid gap-3">
                <input name="name" value={comment.name} onChange={handleCommentChange} className="p-3 rounded bg-slate-700" placeholder="Nama" required />
                <input name="email" value={comment.email} onChange={handleCommentChange} className="p-3 rounded bg-slate-700" placeholder="Email" required />
                <textarea name="message" value={comment.message} onChange={handleCommentChange} rows={5} className="p-3 rounded bg-slate-700" placeholder="Pesan" required />
                <button type="submit" className="px-4 py-2 rounded bg-teal-600 text-white">{sending ? "Mengirim..." : "Kirim"}</button>
                <p className="text-xs text-slate-400">(Form ini mengirim ke Gmail: gustama127@gmail.com)</p>
              </form>
            </div>
          </motion.section>

          {/* Contact */}
          <motion.section ref={contactRef} className="py-12 px-4">
            <div className="max-w-5xl mx-auto bg-slate-800/70 p-6 rounded-lg border border-slate-700">
              <h3 className="text-2xl font-serif font-bold text-teal-400 mb-4 text-center">Contact</h3>
              <ul className="grid md:grid-cols-2 gap-4">
                <li className="flex items-center gap-3"><FaEnvelope className="text-teal-400" /> gustama127@gmail.com</li>
                <li className="flex items-center gap-3"><FaPhone className="text-teal-400" /> 085803107652</li>
                <li className="flex items-center gap-3"><FaInstagram className="text-teal-400" /> @kbofck</li>
                <li className="flex items-center gap-3"><FaTiktok className="text-teal-400" /> @whosuffer</li>
              </ul>
            </div>
          </motion.section>

          <footer className="py-12 text-center text-slate-400">© {new Date().getFullYear()} Farras Arta Gustama — Built with ❤️</footer>
        </main>
      )}

      {/* Floating contact widget */}
      <div className="fixed right-4 bottom-6 z-50 flex flex-col gap-3">
        <a href="https://wa.me/6285803107652" target="_blank" rel="noreferrer" className="p-3 rounded-full bg-green-500 shadow text-white">
          <FaWhatsapp />
        </a>
        <a href="mailto:gustama127@gmail.com" className="p-3 rounded-full bg-slate-800/70 shadow text-white">
          <FaEnvelope />
        </a>
      </div>

      {/* Testimonial mini slider */}
      <div className="fixed left-4 bottom-6 z-40">
        <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-700 shadow">
          <div className="text-sm"><strong>{testimonials[testimonialIndex].name}</strong></div>
          <div className="text-xs text-slate-300">{testimonials[testimonialIndex].text}</div>
        </div>
      </div>

      {/* Dev panel */}
      {devPanelOpen && (
        <div className="fixed inset-0 z-50 flex items-end md:items-start justify-center md:justify-end p-4 pointer-events-auto">
          <div className="w-full md:w-1/3 bg-black/90 text-green-300 rounded-lg p-4 shadow-lg">
            <div className="flex justify-between items-center mb-2">
              <div className="font-mono">Developer Panel</div>
              <button onClick={() => setDevPanelOpen(false)} className="px-2 py-1 rounded bg-slate-700"><FaTimes /></button>
            </div>
            <div className="text-xs font-mono mb-2">Theme: {darkMode ? "dark" : "light"} | Audio: {audioPlaying ? "playing" : "paused"}</div>
            <div className="text-xs font-mono mb-1">Active section: {active}</div>
            <div className="text-xs font-mono">Ctrl+D toggles panel</div>
          </div>
        </div>
      )}

      {/* Chat assistant (mini) */}
      {showChat && (
        <div className="fixed right-20 bottom-6 z-50">
          <div className="w-80 bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="bg-slate-900 text-white p-3 flex justify-between items-center">
              <div>Assistant</div>
              <button onClick={() => setShowChat(false)} className="px-2 py-1 rounded bg-slate-700"><FaTimes /></button>
            </div>
            <div className="p-3 h-48 overflow-y-auto space-y-2">
              {chatMessages.map((m, i) => (
                <div key={i} className={m.from === "bot" ? "text-sm text-slate-700 bg-slate-100 p-2 rounded" : "text-sm text-right text-white bg-teal-600 p-2 rounded"}>
                  {m.text}
                </div>
              ))}
            </div>
            <div className="p-3 border-t">
              <div className="flex gap-2">
                <input value={chatInput} onChange={(e) => setChatInput(e.target.value)} className="flex-1 p-2 border rounded" placeholder="Tanyakan sesuatu..." />
                <button onClick={handleChatSend} className="px-3 py-2 bg-teal-600 text-white rounded">Kirim</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Scroll to top button */}
      {showScrollTop && (
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="fixed right-6 bottom-20 z-50 p-3 rounded-full bg-teal-600 text-white shadow">
          <FaChevronUp />
        </button>
      )}
    </div>
  );
}
