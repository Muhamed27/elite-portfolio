// src/Portfolio.jsx — centered desktop nav + mobile drawer (hamburger), EN default, Education, animations, All filter fixed
import React, { useMemo, useState, useEffect, useRef } from "react";
import {
  Github, Linkedin, Mail, ExternalLink, Download, Code2, Globe,
  Sparkles, Star, PhoneCall, FolderOpen, GraduationCap, Menu, X
} from "lucide-react";

/* ============ Contact ============ */
const EMAIL = "muhamed.muhsen27@gmail.com";
const PHONE = "+972524849796";

/* ============ Helpers ============ */
const DIR = (lang) => (lang === "ar" || lang === "he" ? "rtl" : "ltr");
const isAllTag = (v) => ["all", "All", "الكل", "הכל"].includes(v);

/* ============ Tag labels ============ */
const TAG_LABELS = {
  ar: { all:"الكل", fe:"واجهات", fs:"Full-Stack", react:"React", next:"Next.js", framer:"Framer", node:"Node", sql:"SQL" },
  he: { all:"הכל", fe:"פרונטאנד", fs:"פול-סטאק", react:"React", next:"Next.js", framer:"Framer", node:"Node", sql:"SQL" },
  en: { all:"All", fe:"Frontend", fs:"Full-Stack", react:"React", next:"Next.js", framer:"Framer", node:"Node", sql:"SQL" },
};

/* ============ i18n ============ */
const T = {
  ar: {
    
    brand: "محمد محسن",
    nav: { projects:"المشاريع", skills:"المهارات", about:"نبذة", education:"التعليم", contact:"تواصل" },
    cv: "تنزيل السيرة الذاتية",
    hero: {
      title1: "مبرمج واجهات وتطبيقات ويب",
      highlight: "بناء منتجات سريعة وآمنة",
      p: "أنا محمد محسن — مطوّر ويب (React/Node/SQL). لديّ خبرة عملية في خدمة العملاء وإدارة فرق العمل وأحوّل هذا الانضباط إلى بناء منتجات ذات تجربة استخدام سلسة.",
      browse: "تصفّح المشاريع", email: "تواصل بالبريد", call: "مكالمة سريعة",
      cardAvail: "متاح للعمل الحر", cardRole: "Full-Stack / React / Node",
      cardList: ["لوحات تحكّم وأنظمة حجوزات","صفحات منتجات مع Reviews و FAQ","قواعد بيانات SQL وتكاملات خارجية"],
    },
    skills: { title:"المهارات", sub:"أدواتي المفضّلة للتطوير السريع والجودة العالية" },
    projects: { title:"المشاريع", sub:"عينات مختارة من أعمالي" },
    about: {
      title:"نبذة عنّي",
      p1:"بدأت مسيرتي في خدمة العملاء والضيافة وإدارة الفرق، واليوم أركّز على تطوير تطبيقات ويب كاملة مع اهتمام قوي بالأداء وتجربة المستخدم.",
      p2:"أطمح للانضمام إلى فريق يقدّر الجودة والسرعة وبناء منتجات مؤثرة.",
      tl:[
        {time:"2019–2023", title:"Elma Hotel – Ortorio Restaurant", desc:"مسؤول ورديات / خدمة عملاء وإدارة فريق."},
        {time:"2023–2024", title:"Contel Technologies", desc:"تجميع/تكامل مكوّنات بدقّة عالية."},
        {time:"2024–الآن", title:"Partner 5G – خدمة عملاء", desc:"دعم العملاء وحلول سريعة وإدارة بلاغات."},
      ],
    },
    education: {
      title: "التعليم",
      items: [
        { time:"2018", title:"الثانوية العامة", desc:"" },
        { time:"2022–2025", title:"هندسة برمجيات (قيد الدراسة)", desc:"كلية الإدارة — המכללה למנהל (Minhal College)" },
      ],
    },
    contact: {
      title:"تواصل", p:"الباب مفتوح للتعاون أو التوظيف. رسالة قصيرة توضّح الهدف وروابط ذات صلة تكفّي.",
      ready:"جاهز الآن", startToday:"لنبدأ اليوم", dl:"تنزيل CV", view:"مشاهدة الأعمال",
    },
    footer:{ top:"إلى الأعلى", rights:"كل الحقوق محفوظة" }
  },
  
  he: {
    brand: "מוחמד מוחסן",
    nav: { projects:"פרויקטים", skills:"מיומנויות", about:"אודות", education:"השכלה", contact:"יצירת קשר" },
    cv: "הורדת קו״ח",
    hero: {
      title1: "מפתח ממשקי ווב ואפליקציות",
      highlight: "בניית מוצרים מהירים ובטוחים",
      p: "אני מוחמד מוחסן — מפתח ווב (React/Node/SQL) מרקע של שירות לקוחות והובלת צוותים, עם מיקוד ב-UX ובביצועים.",
      browse: "צפו בפרויקטים", email: "שלחו מייל", call: "שיחה מהירה",
      cardAvail: "זמין לפרילנס", cardRole: "Full-Stack / React / Node",
      cardList: ["לוחות ניהול ומערכות הזמנה","דפי מוצר עם ביקורות ושאלות נפוצות","מסדי נתונים ושילובים"],
    },
    skills: { title:"מיומנויות", sub:"הכלים המועדפים עליי לפיתוח מהיר ואיכותי" },
    projects: { title:"פרויקטים", sub:"דוגמאות נבחרות מהעבודות" },
    about: {
      title:"אודותיי",
      p1:"ניסיון בשירות וניהול; כיום בפיתוח אפליקציות ווב מקצה לקצה עם דגש על חוויית משתמש.",
      p2:"מעוניין להצטרף לצוות שמעריך איכות ו-Clean Code.",
      tl:[
        {time:"2019–2023", title:"Elma Hotel – Ortorio Restaurant", desc:"אחראי משמרת / שירות לקוחות."},
        {time:"2023–2024", title:"Contel Technologies", desc:"הרכבות ואינטגרציה בדייקנות."},
        {time:"2024–כיום", title:"Partner 5G – שירות לקוחות", desc:"תמיכה, פתרון בעיות ותקשורת עם לקוחות."},
      ],
    },
    education: {
      title: "השכלה",
      items: [
        { time:"2018", title:"בגרות / סיום תיכון", desc:"" },
        { time:"2022–2025", title:"הנדסת תוכנה ", desc:"המכללה למנהל — Minhal College" },
      ],
    },
    contact: {
      title:"יצירת קשר", p:"פתוח לשיתופי פעולה ולהעסקה. עדיף מייל קצר עם מטרה ברורה וקישורים.",
      ready:"מוכן עכשיו", startToday:"בואו נתחיל היום", dl:"הורדת קו״ח", view:"צפו בעבודות",
    },
    footer:{ top:"למעלה", rights:"כל הזכויות שמורות" }
  },
  en: {
    brand: "Mohamed Muhsen",
    nav: { projects:"Projects", skills:"Skills", about:"About", education:"Education", contact:"Contact" },
    cv: "Download CV",
    hero: {
      title1: "Frontend & Web App Developer",
      highlight: "Building fast, secure products",
      p: "I'm Mohamed Muhsen — Web developer (React/Node/SQL) with a strong service & team-lead background, focused on UX and performance.",
      browse: "Browse Projects", email: "Email Me", call: "Quick Call",
      cardAvail: "Available for Freelance", cardRole: "Full-Stack / React / Node",
      cardList: ["Dashboards & booking systems","Product pages with reviews & FAQ","SQL databases & integrations"],
    },
    skills: { title:"Skills", sub:"My favorite tools for fast, high-quality development" },
    projects: { title:"Projects", sub:"Selected samples of my work" },
    about: {
      title:"About Me",
      p1:"Background in hospitality/service & team leadership; now building full web apps with polished UX.",
      p2:"Looking to join a team that values quality, clean code, and fast shipping.",
      tl:[
        {time:"2019–2023", title:"Elma Hotel – Ortorio Restaurant", desc:"Shift lead / customer service."},
        {time:"2023–2024", title:"Contel Technologies", desc:"Assembly/integration with high attention to detail."},
        {time:"2024–Present", title:"Partner 5G – Customer Service", desc:"Support, rapid problem solving & communication."},
      ],
    },
    education: {
      title: "Education",
      items: [
        { time:"2018", title:"High-school graduation", desc:"" },
        { time:"2022–2025", title:"Software Engineering (in progress)", desc:"College of Management — Minhal College" },
      ],
    },
    contact: {
      title:"Contact", p:"Open to collaborations and roles. A short email with goals and links is great.",
      ready:"Ready now", startToday:"Let's start today", dl:"Download CV", view:"View Work",
    },
    footer:{ top:"Back to top", rights:"All rights reserved" }
  },
};

/* Socials (replace with real links later) */
const SOCIALS = [
  { label: "GitHub", href: "https://github.com/yourname", Icon: Github },
  { label: "LinkedIn", href: "https://linkedin.com/in/yourname", Icon: Linkedin },
  { label: "Email", href: `mailto:${EMAIL}`, Icon: Mail },
];

/* Demo Projects */
const PROJECTS = {
  ar: [
    { id:"p1", title:"PlanMyTrip – منصة تخطيط رحلات", blurb:"اختيار وجهة وتواريخ مع توصيات وواجهة متعددة اللغات.", tags:["fs","react","sql"], image:"https://picsum.photos/seed/trip/1200/800", demo:"#", code:"#"},
    {
      id: "sasicam",
      title: "SasiCam — صفحة منتج",
      blurb: "لانديغ نظيف مع أنيميشن خفيفة ومُحسّن للموبايل.",
      tags: ["fe","react","framer"],
      image: "/projects/sasicam.jpg",
      demo: "https://sasicam.vercel.app",
      code: "https://github.com/Muhamed27/sasicam" // أو "#"
    },    
    { id:"p3", title:"SmartShop – متجر إلكتروني", blurb:"سلة مشتريات وبوابة دفع تجريبية ولوحة منتجات.", tags:["fs","react","node"], image:"https://picsum.photos/seed/shop/1200/800", demo:"#", code:"#"},
      ],
  he: [
    { id:"p1", title:"PlanMyTrip – תכנון טיולים", blurb:"בחירת יעד ותאריכים עם המלצות וריבוי שפות.", tags:["fs","react","sql"], image:"https://picsum.photos/seed/trip/1200/800", demo:"#", code:"#"},
    {
      id: "sasicam",
      title: "SasiCam — דף מוצר",
      blurb: "לנדינג נקי עם אנימציות עדינות ומותאם לנייד.",
      tags: ["fe","react","framer"],
      image: "/projects/sasicam.jpg",
      demo: "https://sasicam.vercel.app",
      code: "https://github.com/Muhamed27/sasicam"
    },
    { id:"p3", title:"SmartShop – חנות קטנה", blurb:"עגלה, תשלום ניסיוני ולוח ניהול.", tags:["fs","react","node"], image:"https://picsum.photos/seed/shop/1200/800", demo:"#", code:"#"},
  ],


  en: [
    {
  id: "prod1",
  title: "Product Name — Sales Page",            // اسم مشروعك
  blurb: "Short sentence about the product.",     // وصف قصير
  tags: ["fe","react","framer"],                  // غيّر حسب تقنيتك: fe/fs/react/next/framer/node/sql
  image: "/projects/product-1.png", // مؤقتًا صورة افتراضية
  demo: "https://your-live-demo.com",             // رابط الموقع الحقيقي
  code: "#"                                       // أو رابط GitHub؛ خليها # لو ما عندك
},

    { id:"p1", title:"PlanMyTrip – Travel Planner", blurb:"Pick destination & dates with suggestions. Multi-language.", tags:["fs","react","sql"], image:"https://picsum.photos/seed/trip/1200/800", demo:"#", code:"#"},
    {
      id: "sasicam",
      title: "SasiCam — Product Landing",
      blurb: "Clean landing with subtle animations, optimized for mobile.",
      tags: ["fe","react","framer"],               // غيّر حسب التقنية
      image: "/projects/sasicam.jpg",              // أو أي صورة مؤقتًا
      demo: "https://sasicam.vercel.app",          // رابط الـ Live على Vercel
      code: "https://github.com/Muhamed27/sasicam" // أو "#" لو ما بدك تعرض الكود
    },
    { id:"p3", title:"SmartShop – Mini Store", blurb:"Cart, trial checkout, and product dashboard.", tags:["fs","react","node"], image:"https://picsum.photos/seed/shop/1200/800", demo:"#", code:"#"},
  ],
};

const SKILLS = ["JavaScript","TypeScript","React","Next.js","Node.js","Express","SQL","PostgreSQL","Firebase","MongoDB","Framer Motion","Git","Docker","AWS/GCP"];

/* ===== Reveal on scroll (re-init on filter/lang) ===== */
function useReveal(deps = []) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const nodes = Array.from(el.querySelectorAll(".reveal"));
    nodes.forEach(n => n.classList.remove("in"));
    const io = new IntersectionObserver(ents => ents.forEach(e => e.isIntersecting && e.target.classList.add("in")), {threshold:.2});
    nodes.forEach(n => io.observe(n));
    return () => io.disconnect();
  }, deps);
  return ref;
}

/* ===== Fancy 3D tilt + glow ===== */
function useTilt() {
  const onMouseMove = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    const rx = ((y / r.height) - 0.5) * -6;
    const ry = ((x / r.width) - 0.5) * 6;
    el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    el.style.setProperty("--mx", `${(x / r.width) * 100}%`);
    el.style.setProperty("--my", `${(y / r.height) * 100}%`);
  };
  const onLeave = (e) => { e.currentTarget.style.transform = "rotateX(0deg) rotateY(0deg)"; };
  return { onMouseMove, onMouseLeave: onLeave };
}

/* ===================== Page ===================== */
export default function Portfolio() {
  /* Default language = EN */
  const [lang, setLang] = useState(() => localStorage.getItem("lang") || "en");
  useEffect(() => localStorage.setItem("lang", lang), [lang]);
  const dir = DIR(lang);

  /* header state */
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langBtnRef = useRef(null);
  const langPopRef = useRef(null);
  useEffect(() => setLangOpen(false), [lang]); // close on change
  useEffect(() => setMenuOpen(false), [lang]); // close menu on change
  useEffect(() => {
    const onClick = (e) => {
      if (!langOpen) return;
      if (!langBtnRef.current || !langPopRef.current) return;
      if (!langBtnRef.current.contains(e.target) && !langPopRef.current.contains(e.target)) {
        setLangOpen(false);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [langOpen]);

  const tt = T[lang];
  const tagLabels = TAG_LABELS[lang];
  const allProjects = PROJECTS[lang] || [];

  /* filter */
  const [activeTag, setActiveTag] = useState("all");
  useEffect(() => { setActiveTag("all"); }, [lang]);
  const normalized = (activeTag || "all").toLowerCase();
  const projects = useMemo(() => {
    if (isAllTag(normalized)) return allProjects;
    return allProjects.filter((p) => (p.tags || []).map((t)=>String(t).toLowerCase()).includes(normalized));
  }, [normalized, allProjects]);

  const revealRef = useReveal([normalized, lang]);
  const FILTER_CODES = ["all","fe","fs","react","next","framer","node","sql"];

  return (
    <div lang={lang} dir={dir}>
      {/* Inline CSS (header + drawer + animations) */}
      <style>{`
        /* general reveal */
        .reveal{opacity:0;transform:translateY(18px);transition:all .6s ease}
        .reveal.in{opacity:1;transform:none}
        /* hero background orbs */
        .hero-orb{position:absolute;border-radius:50%;filter:blur(30px);
          background: radial-gradient(closest-side, rgba(56,189,248,.35), transparent 60%),
                      radial-gradient(closest-side, rgba(167,139,250,.35), transparent 60%);
          animation: floaty 6s ease-in-out infinite; z-index:-1}
        .hero-orb.orb2{width:220px;height:220px;animation-duration:7.5s;opacity:.8}
        @keyframes floaty{0%{transform:translateY(0)}50%{transform:translateY(-10px)}100%{transform:translateY(0)}}
        /* 3D tilt + glow */
        .fx-tilt{transform-style:preserve-3d;perspective:900px;transition:transform .2s ease}
        .fx-glow{position:relative;overflow:hidden}
        .fx-glow::after{content:"";position:absolute;inset:-1px;border-radius:22px;
          background: radial-gradient(600px 200px at var(--mx,50%) var(--my,50%),
            rgba(56,189,248,.18), rgba(167,139,250,.18), transparent 60%);
          opacity:0;transition:opacity .3s ease;pointer-events:none}
        .fx-glow:hover::after{opacity:1}
        .fx-tilt .thumb img{transform:translateZ(30px) scale(1.02)}
        /* ====== HEADER ====== */
        .header{position:sticky;top:0;z-index:100;background:rgba(2,6,23,.6);backdrop-filter:blur(10px);border-bottom:1px solid var(--border)}
        .topbar{display:flex;align-items:center;gap:14px;padding:10px 16px}
        .brand{display:flex;align-items:center;gap:8px;font-weight:900}
        .actions{display:flex;align-items:center;gap:10px}
        .iconbtn{
          width:42px;height:42px;display:flex;align-items:center;justify-content:center;
          border-radius:12px;background:var(--panel);border:1px solid var(--border);box-shadow:var(--shadow)
        }
        /* desktop centered nav */
        .menu-desktop{display:none}
        @media(min-width:992px){
          .topbar{padding:12px 24px}
          .menu-desktop{
            display:flex;flex:1;justify-content:center;gap:26px;font-weight:700
          }
          .only-mobile{display:none}
        }
        /* language popover (desktop) */
        .popover{position:absolute;top:calc(100% + 8px);min-width:170px;padding:6px;border-radius:14px;
          border:1px solid var(--border);background:rgba(2,6,23,.92);backdrop-filter:blur(10px);
          display:none;box-shadow:0 10px 30px rgba(0,0,0,.4)}
        .popover.show{display:block;animation:pop .15s ease}
        .popitem{width:100%;padding:10px 12px;border:none;background:transparent;color:var(--text);border-radius:10px;text-align:start;font-weight:700}
        .popitem:hover{background:rgba(255,255,255,.06)}
        .popitem.active{background:rgba(255,255,255,.12)}
        @keyframes pop{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
        /* Drawer */
        .backdrop{position:fixed;inset:0;background:rgba(0,0,0,.45);opacity:0;pointer-events:none;transition:opacity .2s}
        .backdrop.show{opacity:1;pointer-events:auto}
        .drawer{position:fixed;top:0;right:-360px;height:100vh;width:min(86vw,340px);background:rgba(5,10,25,.92);
          border-left:1px solid var(--border);backdrop-filter:blur(10px);box-shadow:-20px 0 40px rgba(0,0,0,.4);
          transition:transform .25s ease,right .25s ease;display:flex;flex-direction:column;gap:12px;padding:16px}
        .drawer.show{right:0}
        .drawer-head{display:flex;align-items:center;justify-content:space-between}
        .drawer-nav{display:flex;flex-direction:column;gap:10px}
        .drawer-nav a{padding:12px;border-radius:12px;background:var(--panel);border:1px solid var(--border);font-weight:800}
        .divider{height:1px;background:var(--border);margin:8px 0}
        .chips{display:flex;gap:8px;flex-wrap:wrap}
        .chip{padding:8px 12px;border-radius:999px;border:1px solid var(--border);background:var(--panel);font-weight:800}
        .chip.active{background:rgba(255,255,255,.12)}
        .btn.block{width:100%;text-align:center;justify-content:center}
      `}</style>

      {/* ===== HEADER ===== */}
      <header className="header">
        <div className="topbar container" style={{justifyContent:"space-between"}}>
          {/* Brand */}
          <a href="#hero" className="brand">
            <span className="badge"><Sparkles size={16}/></span>
            <span>{tt.brand}</span>
          </a>

          {/* Centered nav on desktop */}
          <nav className="menu-desktop">
            <a href="#projects">{tt.nav.projects}</a>
            <a href="#skills">{tt.nav.skills}</a>
            <a href="#about">{tt.nav.about}</a>
            <a href="#education">{tt.nav.education}</a>
            <a href="#contact">{tt.nav.contact}</a>
          </nav>

          {/* Actions: Globe (desktop), CV, Hamburger (mobile) */}
          <div className="actions">
            {/* desktop language popover */}
            <div className="only-desktop" style={{position:"relative"}}>
              <button ref={langBtnRef} className="iconbtn" title="Language" onClick={()=>setLangOpen(v=>!v)}>
                <Globe size={18}/>
              </button>
              <div ref={langPopRef} className={`popover ${langOpen ? "show" : ""}`} style={dir==="rtl"?{right:0}:{left:0}}>
                <button className={`popitem ${lang==="ar" ? "active":""}`} onClick={()=>setLang("ar")}>العربية</button>
                <button className={`popitem ${lang==="he" ? "active":""}`} onClick={()=>setLang("he")}>עברית</button>
                <button className={`popitem ${lang==="en" ? "active":""}`} onClick={()=>setLang("en")}>English</button>
              </div>
            </div>

            <a href="/cv.pdf" className="iconbtn" title={tt.cv} download><Download size={18}/></a>

            {/* Hamburger (mobile only) */}
            <button className="iconbtn only-mobile" aria-label="menu" onClick={()=>setMenuOpen(true)}><Menu size={18}/></button>
          </div>
        </div>

        {/* Mobile drawer */}
        <div className={`backdrop ${menuOpen ? "show" : ""}`} onClick={()=>setMenuOpen(false)}/>
        <aside className={`drawer ${menuOpen ? "show" : ""}`}>
          <div className="drawer-head">
            <div className="brand" style={{fontSize:16}}>{tt.brand}</div>
            <button className="iconbtn" onClick={()=>setMenuOpen(false)}><X size={18}/></button>
          </div>
          <nav className="drawer-nav">
            <a href="#projects" onClick={()=>setMenuOpen(false)}>{tt.nav.projects}</a>
            <a href="#skills" onClick={()=>setMenuOpen(false)}>{tt.nav.skills}</a>
            <a href="#about" onClick={()=>setMenuOpen(false)}>{tt.nav.about}</a>
            <a href="#education" onClick={()=>setMenuOpen(false)}>{tt.nav.education}</a>
            <a href="#contact" onClick={()=>setMenuOpen(false)}>{tt.nav.contact}</a>
          </nav>
          <div className="divider"/>
          <div>
            <div className="sub" style={{marginBottom:8}}>Language</div>
            <div className="chips">
              <button className={`chip ${lang==="ar" ? "active":""}`} onClick={()=>setLang("ar")}>العربية</button>
              <button className={`chip ${lang==="he" ? "active":""}`} onClick={()=>setLang("he")}>עברית</button>
              <button className={`chip ${lang==="en" ? "active":""}`} onClick={()=>setLang("en")}>English</button>
            </div>
          </div>
          <a href="/cv.pdf" className="btn block" download><Download size={16}/> {tt.cv}</a>
        </aside>
      </header>

      {/* ===== MAIN ===== */}
      <main className="container" ref={revealRef}>
        {/* Hero with animated orbs */}
        <section id="hero" className="section">
          <div style={{position:"relative"}}>
            <div className="hero-orb" style={{top:-40, ...(dir==="rtl"?{left:"-60px"}:{right:"-60px"}), width:280, height:280}}/>
            <div className="hero-orb orb2" style={{bottom:-60, ...(dir==="rtl"?{right:"-40px"}:{left:"-40px"})}}/>
            <div className="grid grid-cols-2">
              <div className="reveal">
                <h1 className="h1">{T[lang].hero.title1}<span className="gradient">{T[lang].hero.highlight}</span></h1>
                <p className="p">{T[lang].hero.p}</p>
                <div className="row" style={{marginTop:16}}>
                  <a href="#projects" className="btn"><ExternalLink size={16}/> {T[lang].hero.browse}</a>
                  <a href={`mailto:${EMAIL}`} className="btn"><Mail size={16}/> {T[lang].hero.email}</a>
                  <a href={`tel:${PHONE}`} className="btn"><PhoneCall size={16}/> {T[lang].hero.call}</a>
                </div>
                <div className="row" style={{marginTop:16}}>
                  {SOCIALS.map(({label,href,Icon}) => (
                    <a key={label} href={href} target="_blank" rel="noreferrer" className="row" style={{opacity:.9}}>
                      <Icon size={18}/> <span style={{fontSize:14}}>{label}</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="reveal">
                <div className="card">
                  <div className="row" style={{alignItems:"center"}}>
                    <div style={{width:56, height:56, borderRadius:16, background:"linear-gradient(135deg, rgba(56,189,248,.3), rgba(167,139,250,.3))", border:"1px solid var(--border)"}}/>
                    <div>
                      <div className="sub">{T[lang].hero.cardAvail}</div>
                      <div style={{fontWeight:700}}>{T[lang].hero.cardRole}</div>
                    </div>
                  </div>
                  <ul className="p" style={{marginTop:14}}>
                    {T[lang].hero.cardList.map((li,i)=>(<li key={i}>• {li}</li>))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="section">
          <div className="title"><span className="badge"><Star size={16}/></span><div>{T[lang].skills.title}</div></div>
          <div className="sub">{T[lang].skills.sub}</div>
          <div className="skills reveal" style={{marginTop:16}}>
            {SKILLS.map(s => <div key={s} className="skill">{s}</div>)}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="section">
          <div className="title"><span className="badge"><FolderOpen size={16}/></span><div>{T[lang].projects.title}</div></div>
          <div className="sub">{T[lang].projects.sub}</div>

          <div className="filter reveal" style={{marginTop:16}}>
            {FILTER_CODES.map((code) => (
              <button key={code} className={`tag ${normalized===code ? "active":""}`} onClick={()=>setActiveTag(code)}>
                {tagLabels[code]}
              </button>
            ))}
          </div>

          <div className="projects">
            {projects.map((p) => (
              <article key={p.id} className="card reveal fx-tilt fx-glow" {...useTilt()}>
                <div className="thumb"><img src={p.image} alt={p.title}/></div>
                <div className="project-title"><FolderOpen size={18}/> {p.title}</div>
                <div className="project-blurb">{p.blurb}</div>
                <div className="badges">{p.tags.map(code => <span key={code} className="badge">{tagLabels[code]}</span>)}</div>
                <div className="row">
                  <a href={p.demo} target="_blank" rel="noreferrer" className="btn"><Globe size={16}/> Live Demo</a>
                  <a href={p.code} target="_blank" rel="noreferrer" className="btn"><Code2 size={16}/> Source</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* About */}
        <section id="about" className="section">
          <div className="title"><span className="badge"><Code2 size={16}/></span><div>{T[lang].about.title}</div></div>
          <div className="grid grid-cols-2">
            <div className="reveal">
              <p className="p">{T[lang].about.p1}</p>
              <p className="p">{T[lang].about.p2}</p>
            </div>
            <div className="reveal">
              <div className="timeline">
                {T[lang].about.tl.map((e,i)=>(
                  <div key={i} className="item">
                    <div className="sub">{e.time}</div>
                    <div style={{fontWeight:800}}>{e.title}</div>
                    <div className="p">{e.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Education */}
        <section id="education" className="section">
          <div className="title"><span className="badge"><GraduationCap size={16}/></span><div>{T[lang].education.title}</div></div>
          <div className="timeline reveal" style={{marginTop:16}}>
            {T[lang].education.items.map((e,i)=>(
              <div key={i} className="item">
                <div className="sub">{e.time}</div>
                <div style={{fontWeight:800}}>{e.title}</div>
                {e.desc && <div className="p">{e.desc}</div>}
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section">
          <div className="title"><span className="badge"><Mail size={16}/></span><div>{T[lang].contact.title}</div></div>
          <div className="grid grid-cols-2">
            <div className="card reveal">
              <p className="p">{T[lang].contact.p}</p>
              <div className="row" style={{marginTop:12}}>
                <a href={`mailto:${EMAIL}`} className="btn"><Mail size={16}/> {EMAIL}</a>
                <a href="https://github.com/yourname" target="_blank" rel="noreferrer" className="btn"><Github size={16}/> github.com/yourname</a>
                <a href="https://linkedin.com/in/yourname" target="_blank" rel="noreferrer" className="btn"><Linkedin size={16}/> in/yourname</a>
                <a href={`tel:${PHONE}`} className="btn"><PhoneCall size={16}/> {PHONE}</a>
              </div>
            </div>
            <div className="card reveal">
              <div className="sub">{T[lang].contact.ready}</div>
              <h3 style={{margin:"6px 0 0", fontWeight:900, fontSize:22}}>{T[lang].contact.startToday}</h3>
              <ul className="p" style={{marginTop:12}}>
                <li>• React UI</li>
                <li>• Product pages with animation</li>
                <li>• Databases & integrations</li>
              </ul>
              <div className="row" style={{marginTop:12}}>
                <a href="/cv.pdf" download className="btn"><Download size={16}/> {T[lang].contact.dl}</a>
                <a href="#projects" className="btn"><ExternalLink size={16}/> {T[lang].contact.view}</a>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="footer">
          <div className="row" style={{justifyContent:"space-between"}}>
            <div>© {new Date().getFullYear()} {T[lang].brand} — {T[lang].footer.rights}</div>
            <div className="row"><a href="#hero">{T[lang].footer.top}</a></div>
          </div>
        </footer>
      </main>
    </div>
  );
}
