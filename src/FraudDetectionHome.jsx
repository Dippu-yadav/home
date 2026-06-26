import { useState, useEffect, useRef } from "react";

const NAV_LINKS = [
  ["Capabilities", "features"],
  ["Workflow", "workflow"],
  ["Compliance", "compliance"],
  ["Security", "security"],
];

const STATS = [
  { value: "99.7%", label: "Detection Accuracy" },
  { value: "2.1s", label: "Avg. Analysis Time" },
  { value: "4M+", label: "Documents Verified" },
  { value: "Zero", label: "Data Breaches" },
];

const FEATURES = [
  {
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    title: "AI Forgery Detection",
    desc: "Deep learning models detect pixel-level manipulations, altered metadata, and cloned document signatures with 99.7% accuracy.",
    accent: "#175747",
  },
  {
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5zm6-10.125a1.875 1.875 0 11-3.75 0 1.875 1.875 0 013.75 0zm1.294 6.336a6.721 6.721 0 01-3.17.789 6.721 6.721 0 01-3.168-.789 3.376 3.376 0 016.338 0z" />
      </svg>
    ),
    title: "KYC Compliance",
    desc: "Automated identity verification against global watchlists, PEP databases, and sanction lists — fully compliant with RBI, SEBI, and FATF guidelines.",
    accent: "#19705a",
  },
  {
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
      </svg>
    ),
    title: "Financial Anomaly Detection",
    desc: "Real-time transaction pattern analysis flags income inconsistencies, fabricated bank statements, and suspicious cash flow signatures.",
    accent: "#c99a42",
  },
  {
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5a17.92 17.92 0 01-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
      </svg>
    ),
    title: "Ownership Verification",
    desc: "Cross-reference property records, corporate registries, and beneficial ownership chains to expose fraudulent title transfers and shell entities.",
    accent: "#123d34",
  },
];

const HOW_IT_WORKS = [
  { step: "01", title: "Upload Documents", desc: "Securely upload PDFs, scans, or photos of identity, financial, or ownership documents." },
  { step: "02", title: "AI Analysis", desc: "Our models extract data, check authenticity, and score each document across 40+ fraud indicators." },
  { step: "03", title: "Risk Scoring", desc: "Receive a comprehensive fraud score with a breakdown by category — forgery, KYC, financial, ownership." },
  { step: "04", title: "Team Routing", desc: "Flagged cases are automatically routed to the right team — Legal, Compliance, Risk, or Investigation." },
];

const ACCEPTED_TYPES = ["PDF", "JPG", "PNG", "DOCX", "XLSX", "TIFF"];

function AnimatedCounter({ end, suffix = "", duration = 1800 }) {
  const [display, setDisplay] = useState("0");
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        if (isNaN(parseFloat(end))) { setDisplay(end); return; }
        const target = parseFloat(end);
        const start = Date.now();
        const tick = () => {
          const p = Math.min((Date.now() - start) / duration, 1);
          const ease = 1 - Math.pow(1 - p, 3);
          const cur = target * ease;
          setDisplay(Number.isInteger(target) ? Math.round(cur).toString() : cur.toFixed(1));
          if (p < 1) requestAnimationFrame(tick);
          else setDisplay(end);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return <span ref={ref}>{display}{suffix}</span>;
}

function UploadZone() {
  const [dragging, setDragging] = useState(false);
  const [files, setFiles] = useState([]);
  const inputRef = useRef(null);

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const dropped = Array.from(e.dataTransfer.files).slice(0, 5);
    setFiles(prev => [...prev, ...dropped].slice(0, 5));
  };

  const handleChange = (e) => {
    const selected = Array.from(e.target.files).slice(0, 5);
    setFiles(prev => [...prev, ...selected].slice(0, 5));
  };

  const removeFile = (i) => setFiles(prev => prev.filter((_, idx) => idx !== i));

  const formatSize = (bytes) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / 1048576).toFixed(1) + " MB";
  };

  const getIcon = (name) => {
    const ext = name.split(".").pop().toLowerCase();
    if (["jpg", "jpeg", "png", "tiff", "gif"].includes(ext)) return "🖼️";
    if (ext === "pdf") return "📄";
    if (["doc", "docx"].includes(ext)) return "📝";
    if (["xls", "xlsx"].includes(ext)) return "📊";
    return "📁";
  };

  return (
    <div className="w-full">
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`relative cursor-pointer rounded-2xl border-2 border-dashed transition-all duration-300 p-10 text-center group
          ${dragging
            ? "border-bank-500 bg-bank-50"
            : "border-white/15 hover:border-bank-500 hover:bg-bank-50/70 bg-bank-800"
          }`}
      >
        <input ref={inputRef} type="file" multiple accept=".pdf,.jpg,.jpeg,.png,.doc,.docx,.xls,.xlsx,.tiff" className="hidden" onChange={handleChange} />

        <div className={`mx-auto mb-4 w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300
          ${dragging ? "bg-bank-100" : "bg-bank-50 group-hover:bg-bank-100"}`}>
          <svg className={`w-8 h-8 transition-colors duration-300 ${dragging ? "text-gold-500" : "text-bank-500/60 group-hover:text-gold-500"}`}
            fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
          </svg>
        </div>

        <p className="text-white font-semibold text-lg mb-1">
          {dragging ? "Drop to upload" : "Drag & drop documents"}
        </p>
        <p className="text-stone-500 text-sm mb-4">or click to browse — up to 5 files, 10 MB each</p>

        <div className="flex flex-wrap gap-2 justify-center">
          {ACCEPTED_TYPES.map(t => (
            <span key={t} className="text-xs font-semibold px-2.5 py-1 rounded-full bg-bank-50 text-gold-400 border border-bank-100">{t}</span>
          ))}
        </div>
      </div>

      {files.length > 0 && (
        <div className="mt-4 space-y-2">
          {files.map((f, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-bank-800 border border-white/10 hover:border-white/15 transition-colors group">
              <span className="text-xl">{getIcon(f.name)}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-stone-200 truncate">{f.name}</p>
                <p className="text-xs text-stone-500">{formatSize(f.size)}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs px-2 py-0.5 rounded-full bg-amber-400/10 text-amber-300 border border-amber-400/15 font-medium">Pending</span>
                <button onClick={(e) => { e.stopPropagation(); removeFile(i); }}
                  className="opacity-0 group-hover:opacity-100 transition-opacity w-6 h-6 rounded-full hover:bg-red-500/10 flex items-center justify-center">
                  <svg className="w-3.5 h-3.5 text-red-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          ))}

          <button className="bank-glow w-full mt-2 py-3 rounded-xl bg-gold-500 hover:bg-gold-400 active:scale-[0.99] text-bank-950 font-bold text-sm transition-all duration-200 flex items-center justify-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Analyze {files.length} document{files.length > 1 ? "s" : ""}
          </button>
        </div>
      )}
    </div>
  );
}

function AuthModal({ mode, onClose, onSwitch }) {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "analyst" });
  const [show, setShow] = useState(false);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/85 backdrop-blur-md" />
      <div className="relative w-full max-w-md bg-bank-800 rounded-3xl shadow-2xl shadow-black overflow-hidden border border-white/10" onClick={e => e.stopPropagation()}>

        {/* Header strip */}
        <div className="bg-gradient-to-br from-bank-950 via-bank-900 to-[#241d11] px-8 pt-8 pb-6 border-b border-gold-500/15">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gold-500/10 border border-gold-500/20 flex items-center justify-center">
                <svg className="w-4 h-4 text-gold-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                </svg>
              </div>
              <span className="text-white font-semibold text-sm">VerifyShield Banking</span>
            </div>
            <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <h2 className="text-white text-2xl font-bold">{mode === "login" ? "Welcome back" : "Create account"}</h2>
          <p className="text-stone-400 text-sm mt-1">
            {mode === "login" ? "Sign in to your secure workspace" : "Join your organization's fraud team"}
          </p>
        </div>

        {/* Form */}
        <div className="px-8 py-6 space-y-4">
          {mode === "signup" && (
            <div>
              <label className="block text-xs font-semibold text-stone-400 uppercase tracking-wider mb-1.5">Full Name</label>
              <input type="text" placeholder="Rajesh Kumar" value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl bg-bank-900 border border-white/15 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/15 outline-none text-stone-100 text-sm transition-all" />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-stone-400 uppercase tracking-wider mb-1.5">Email Address</label>
            <input type="email" placeholder="you@yourbank.com" value={form.email}
              onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
              className="w-full px-4 py-3 rounded-xl bg-bank-900 border border-white/15 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/15 outline-none text-stone-100 text-sm transition-all" />
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-400 uppercase tracking-wider mb-1.5">Password</label>
            <div className="relative">
              <input type={show ? "text" : "password"} placeholder="••••••••••••" value={form.password}
                onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                className="w-full px-4 py-3 pr-12 rounded-xl bg-bank-900 border border-white/15 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/15 outline-none text-stone-100 text-sm transition-all" />
              <button type="button" onClick={() => setShow(s => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-500 hover:text-stone-300">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  {show
                    ? <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                    : <><path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></>
                  }
                </svg>
              </button>
            </div>
          </div>

          {mode === "signup" && (
            <div>
              <label className="block text-xs font-semibold text-stone-400 uppercase tracking-wider mb-1.5">Role</label>
              <select value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl border border-white/15 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/15 outline-none text-stone-200 text-sm bg-bank-900 transition-all">
                <option value="analyst">Analyst</option>
                <option value="legal">Legal Team</option>
                <option value="compliance">Compliance Officer</option>
                <option value="risk">Risk Analyst</option>
                <option value="investigation">Investigator</option>
              </select>
            </div>
          )}

          {mode === "login" && (
            <div className="flex justify-end">
              <button className="text-xs text-gold-400 hover:text-gold-300 font-medium">Forgot password?</button>
            </div>
          )}

          <button className="bank-glow w-full py-3.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-bank-950 font-bold text-sm transition-all duration-200 active:scale-[0.98] mt-2">
            {mode === "login" ? "Sign in securely" : "Create account"}
          </button>

          <div className="relative my-1">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10" /></div>
            <div className="relative flex justify-center">
              <span className="bg-bank-800 px-3 text-xs text-stone-500">or continue with</span>
            </div>
          </div>

          <button className="w-full py-3 rounded-xl border border-white/15 hover:border-white/25 hover:bg-white/5 text-stone-200 font-medium text-sm transition-all flex items-center justify-center gap-2">
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Sign in with Google
          </button>
        </div>

        <div className="px-8 pb-6 text-center">
          <p className="text-sm text-stone-400">
            {mode === "login" ? "Don't have an account? " : "Already have an account? "}
            <button onClick={onSwitch} className="text-gold-400 font-semibold hover:text-gold-300">
              {mode === "login" ? "Sign up" : "Sign in"}
            </button>
          </p>
        </div>

        {/* Security badge */}
        <div className="bg-white/5 px-8 py-3 flex items-center justify-center gap-2 border-t border-white/10">
          <svg className="w-3.5 h-3.5 text-stone-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
          </svg>
          <span className="text-xs text-stone-500">256-bit SSL encrypted · ISO 27001 certified · SOC 2 Type II</span>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [modal, setModal] = useState(null); // "login" | "signup" | null
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    document.body.style.overflow = modal ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [modal]);

  return (
    <div className="min-h-screen bg-bank-950 font-sans text-stone-100">

      {/* ── Navbar ── */}
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled ? "bg-bank-900/90 backdrop-blur-xl shadow-sm border-b border-white/10" : "bg-transparent"}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-bank-700 to-bank-950 flex items-center justify-center shadow-lg shadow-black/60 ring-1 ring-white/20">
                <svg className="w-5 h-5 text-gold-400" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18M4.5 9.75h15M5.25 21V9.75m4.5 11.25V9.75m4.5 11.25V9.75m4.5 11.25V9.75M3 9.75 12 3l9 6.75" />
                </svg>
              </div>
              <div>
                <span className="block font-bold text-white text-base tracking-tight leading-none">VerifyShield</span>
                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-gold-500">Banking Intelligence</span>
              </div>
            </div>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-8">
              {NAV_LINKS.map(([label, id]) => (
                <a key={id} href={`#${id}`} className="text-sm font-semibold text-stone-300 hover:text-gold-400 transition-colors">{label}</a>
              ))}
            </div>

            {/* Auth buttons */}
            <div className="hidden md:flex items-center gap-3">
              <button onClick={() => setModal("login")}
                className="text-sm font-semibold text-gold-300 hover:text-gold-500 px-4 py-2 rounded-lg transition-colors">
                Sign in
              </button>
              <button onClick={() => setModal("signup")}
                className="bank-glow text-sm font-bold text-bank-950 bg-gold-500 hover:bg-gold-400 px-5 py-2.5 rounded-xl transition-all duration-200 active:scale-95">
                Get started
              </button>
            </div>

            {/* Mobile hamburger */}
            <button className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg hover:bg-white/10"
              onClick={() => setMobileMenu(m => !m)}>
              <svg className="w-5 h-5 text-stone-200" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                {mobileMenu
                  ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenu && (
          <div className="md:hidden bg-bank-800 border-t border-white/10 px-6 py-4 space-y-3">
            {NAV_LINKS.map(([label, id]) => <a key={id} href={`#${id}`} className="block text-sm font-medium text-stone-200 py-1">{label}</a>)}
            <div className="pt-2 flex gap-3">
              <button onClick={() => { setModal("login"); setMobileMenu(false); }}
                className="flex-1 py-2.5 text-sm font-semibold border border-white/15 rounded-xl text-gold-300">Sign in</button>
              <button onClick={() => { setModal("signup"); setMobileMenu(false); }}
                className="flex-1 py-2.5 text-sm font-bold bg-gold-500 text-bank-950 rounded-xl">Get started</button>
            </div>
          </div>
        )}
      </nav>

      {/* ── Hero ── */}
      <section className="bank-grid relative min-h-screen flex items-center pt-16 overflow-hidden">
        {/* Background geometry */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-gold-500/10 blur-3xl" />
          <div className="absolute top-1/2 -left-48 w-[400px] h-[400px] rounded-full bg-white/[0.025] blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-gold-400/[0.04] blur-3xl" />
          {/* Grid pattern */}
          <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e1bd75" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-16 items-center">

          {/* Left copy */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-bank-50 border border-bank-100 mb-8">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs font-bold text-gold-300 tracking-wide uppercase">Trusted by 120+ banks, NBFCs & fintech teams</span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-black text-white leading-[1.02] tracking-[-0.04em] mb-6">
              Protect every<br />
              <span className="text-gold-400 relative">
                banking decision
                <svg className="absolute -bottom-2 left-0 w-full" height="6" viewBox="0 0 200 6" fill="none">
                  <path d="M0 5 Q50 1 100 4 Q150 7 200 3" stroke="#c99a42" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
                </svg>
              </span>
              {" "}from fraud.
            </h1>

            <p className="text-lg text-stone-400 leading-relaxed mb-10 max-w-xl">
              A unified fraud intelligence layer for KYC documents, account statements, loan files, and ownership records—with explainable risk scores in seconds.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <button onClick={() => setModal("signup")}
                className="bank-glow px-8 py-4 rounded-2xl bg-gold-500 hover:bg-gold-400 text-bank-950 font-bold text-base transition-all duration-200 active:scale-95">
                Open secure workspace
              </button>
              <button className="px-8 py-4 rounded-2xl border border-white/15 hover:border-gold-500/40 hover:bg-bank-800 text-white font-bold text-base transition-all flex items-center gap-2">
                <svg className="w-5 h-5 text-gold-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.91 11.672a.375.375 0 010 .656l-5.603 3.113a.375.375 0 01-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112z" />
                </svg>
                Watch demo
              </button>
            </div>

            {/* Trust logos */}
            <div className="flex items-center gap-4 flex-wrap">
              <span className="text-xs text-stone-500 font-medium uppercase tracking-wider">Compliant with</span>
              {["RBI", "SEBI", "FATF", "ISO 27001", "SOC 2"].map(b => (
                <span key={b} className="text-xs font-bold text-gold-300 bg-bank-800/80 border border-bank-900/10 px-3 py-1.5 rounded-lg shadow-sm">{b}</span>
              ))}
            </div>
          </div>

          {/* Right — Upload card */}
          <div className="relative">
            {/* Floating badge */}
            <div className="absolute -top-5 -left-5 z-10 bg-bank-800 rounded-2xl shadow-xl shadow-black/50 border border-white/10 px-4 py-3 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-400/10 border border-emerald-400/15 flex items-center justify-center">
                <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-stone-500">Last analyzed</p>
                <p className="text-sm font-bold text-white">KYC identity verified</p>
              </div>
            </div>

            {/* Floating score badge */}
            <div className="absolute -bottom-4 -right-4 z-10 bg-bank-800 rounded-2xl shadow-xl shadow-black/50 border border-red-500/20 px-4 py-3 text-center">
              <p className="text-xs text-stone-500 mb-0.5">Fraud Risk Score</p>
              <p className="text-2xl font-black text-red-500">87<span className="text-sm font-semibold text-stone-500">/100</span></p>
              <span className="text-xs font-bold text-red-400 bg-red-500/10 border border-red-500/15 px-2 py-0.5 rounded-full">High Risk</span>
            </div>

            <div className="bank-card bg-bank-800/95 backdrop-blur rounded-[2rem] border border-white/10 p-8 ring-1 ring-white/5">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-lg font-bold text-white">New risk assessment</h2>
                  <p className="text-sm text-stone-500">KYC · AML · Lending · Ownership</p>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-400/10 border border-emerald-400/15">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                  <span className="text-xs font-semibold text-emerald-400">Secure</span>
                </div>
              </div>

              <UploadZone />

              <div className="mt-6 pt-5 border-t border-bank-900/10 grid grid-cols-3 gap-4 text-center">
                {[["AES-256", "Encryption"], ["India", "Data residency"], ["24×7", "Risk monitoring"]].map(([v, l]) => (
                  <div key={l}>
                    <p className="text-sm font-bold text-gold-400">{v}</p>
                    <p className="text-xs text-stone-500">{l}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="bg-gradient-to-r from-bank-950 via-bank-900 to-bank-800 py-16 border-y border-gold-500/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {STATS.map(({ value, label }) => {
              const num = parseFloat(value.replace(/[^0-9.]/g, ""));
              const suffix = value.replace(/[0-9.]/g, "");
              const isNaN_ = isNaN(num) || value === "Zero";
              return (
                <div key={label} className="text-center">
                  <div className="text-4xl lg:text-5xl font-black text-white mb-2">
                    {isNaN_ ? value : <AnimatedCounter end={value.includes(".") ? value.replace(/[^0-9.]/g, "") : num.toString()} suffix={suffix} />}
                  </div>
                  <div className="text-stone-500 text-sm font-medium">{label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="py-24 bg-bank-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-xs font-bold text-gold-400 uppercase tracking-[0.2em] mb-3">Banking Risk Intelligence</p>
            <h2 className="text-4xl font-black text-white mb-4">Four fraud vectors. One control layer.</h2>
            <p className="text-stone-400 text-lg max-w-2xl mx-auto">Every document passes through a multi-layered analysis pipeline trained on millions of real fraud cases from Indian and global financial institutions.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {FEATURES.map((f) => (
              <div key={f.title}
                className="group p-8 rounded-3xl border border-white/10 hover:border-gold-500/35 hover:shadow-xl hover:shadow-black/40 transition-all duration-300 cursor-pointer bg-[#131313] relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-bank-50/0 to-bank-50/0 group-hover:from-bank-50 group-hover:to-transparent transition-all duration-300 rounded-3xl" />
                <div className="relative">
                  <div className="w-12 h-12 rounded-2xl bg-bank-50 group-hover:bg-bank-100 flex items-center justify-center text-gold-400 mb-5 transition-colors ring-1 ring-bank-900/5">
                    {f.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{f.title}</h3>
                  <p className="text-stone-400 leading-relaxed">{f.desc}</p>
                  <div className="mt-5 flex items-center gap-1.5 text-gold-400 font-semibold text-sm group-hover:gap-3 transition-all">
                    <span>Learn more</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section id="workflow" className="py-24 bg-bank-950">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-xs font-bold text-gold-400 uppercase tracking-[0.2em] mb-3">Controlled Workflow</p>
            <h2 className="text-4xl font-black text-white mb-4">From evidence to action in seconds</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-0 relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-10 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-bank-500/30 to-transparent" />

            {HOW_IT_WORKS.map((item, i) => (
              <div key={item.step} className="relative text-center px-6">
                <div className="w-20 h-20 rounded-2xl bg-bank-800 border-2 border-white/10 flex flex-col items-center justify-center mx-auto mb-6 shadow-sm relative z-10">
                  <span className="text-xs font-bold text-gold-500/60 tracking-widest">{item.step}</span>
                  <svg className="w-5 h-5 text-gold-400" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d={[
                      "M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M7.5 7.5 12 3m0 0 4.5 4.5M12 3v13.5",
                      "M9.75 3.75h4.5m-9 3h13.5m-12 0 .75 13.5h9l.75-13.5M9 10.5v6m6-6v6",
                      "M3.75 3v18h17.25M7.5 15l3-3 3 1.5 4.5-6",
                      "M6 3v12m0 0-3-3m3 3 3-3m9 9V9m0 0-3 3m3-3 3 3",
                    ][i]} />
                  </svg>
                </div>
                <h3 className="font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-stone-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Routing table ── */}
      <section id="compliance" className="py-24 bg-bank-800">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-bold text-gold-400 uppercase tracking-[0.2em] mb-3">Smart Routing</p>
            <h2 className="text-4xl font-black text-white mb-4">Every case goes to the right team</h2>
            <p className="text-stone-400 text-lg">Automatic routing eliminates manual triage. High-risk cases get a priority due date.</p>
          </div>

          <div className="rounded-3xl border border-white/10 overflow-hidden bank-card bg-[#101010]">
            <div className="grid grid-cols-4 bg-bank-950 px-6 py-4 text-xs font-bold text-gold-300/75 uppercase tracking-widest">
              <span>Fraud Type</span><span>Assigned Team</span><span>Priority</span><span>Due Within</span>
            </div>
            {[
              ["Forgery", "Investigation Team", "Critical", "4 hours", "red"],
              ["Ownership", "Legal Team", "High", "24 hours", "orange"],
              ["Financial Anomaly", "Risk Team", "High", "24 hours", "orange"],
              ["KYC / Identity", "Compliance Team", "Medium", "72 hours", "yellow"],
            ].map(([type, team, pri, due, color]) => (
              <div key={type} className="grid grid-cols-4 px-6 py-4 items-center border-t border-white/5 hover:bg-white/5 transition-colors">
                <span className="font-semibold text-stone-200 text-sm">{type}</span>
                <span className="text-sm text-stone-300">{team}</span>
                <span className={`inline-flex w-fit text-xs font-bold px-2.5 py-1 rounded-full
                  ${color === "red" ? "bg-red-500/10 text-red-400 border border-red-500/15" : color === "orange" ? "bg-orange-500/10 text-orange-300 border border-orange-500/15" : "bg-yellow-500/10 text-yellow-300 border border-yellow-500/15"}`}>
                  {pri}
                </span>
                <span className="text-sm text-stone-400">{due}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section id="security" className="py-24 bg-bank-950 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-gold-500/10 blur-3xl" />
          <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-gold-500/10 blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-xs font-bold text-gold-400 uppercase tracking-[0.2em] mb-4">Institution-grade protection</p>
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
            Your next fraud case<br />deserves a faster answer.
          </h2>
          <p className="text-stone-400 text-lg mb-10 max-w-2xl mx-auto">
            Join 120+ financial institutions using VerifyShield to protect their customers and cut fraud losses by an average of 67%.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => setModal("signup")}
              className="bank-glow px-10 py-4 rounded-2xl bg-gold-500 hover:bg-gold-400 text-bank-950 font-bold text-base transition-all active:scale-95">
              Start 14-day free trial
            </button>
            <button className="px-10 py-4 rounded-2xl border border-white/15 hover:border-gold-400/70 text-stone-300 hover:text-white font-bold text-base transition-all">
              Schedule a demo
            </button>
          </div>
          <p className="text-stone-600 text-sm mt-6">Private cloud ready · Audit logs included · Role-based access</p>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-black py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-bank-800 flex items-center justify-center">
                <svg className="w-4 h-4 text-gold-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18M4.5 9.75h15M5.25 21V9.75m4.5 11.25V9.75m4.5 11.25V9.75m4.5 11.25V9.75M3 9.75 12 3l9 6.75" />
                </svg>
              </div>
              <span className="font-bold text-stone-300">VerifyShield</span>
            </div>

            <div className="flex gap-8">
              {["Privacy", "Terms", "Security", "API Docs", "Contact"].map(l => (
                <a key={l} href="#" className="text-sm text-stone-400 hover:text-stone-300 transition-colors">{l}</a>
              ))}
            </div>

            <p className="text-sm text-stone-600">© 2026 VerifyShield. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* ── Auth Modal ── */}
      {modal && (
        <AuthModal
          mode={modal}
          onClose={() => setModal(null)}
          onSwitch={() => setModal(m => m === "login" ? "signup" : "login")}
        />
      )}
    </div>
  );
}
