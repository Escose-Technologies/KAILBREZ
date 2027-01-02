import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { validateName, validatePhone } from './utils/validation.js';
import BorewellCalculator from './components/BorewellCalculator.jsx';
import './preview.css';

// KailBrez Group — approved preview design (Space kailbrez-group-website)
// implemented in React: 3D hero, industries explorer, about/team/gallery/
// testimonials/FAQ/contact, installable-app banner, mobile call bar.

const WA = '918740867051';
const waLink = (text) => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;
const HeroScene = lazy(() => import('./components/HeroScene.jsx'));

// 3D sirf badi screen + achha network + taqatwar device par; phone/slow par
// halka CSS hero (design waisa hi, bojh kam).
function shouldLoad3D() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  if (!window.matchMedia('(min-width: 900px)').matches) return false;
  const conn = navigator.connection;
  if (conn && (conn.saveData || ['slow-2g', '2g', '3g'].includes(conn.effectiveType))) return false;
  if (navigator.deviceMemory && navigator.deviceMemory < 4) return false;
  if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) return false;
  return true;
}

const WA_GENERAL = waLink('Hello KAILBREZ Group, I would like to make an enquiry.');

const ICON_PATHS = {
  water: <path d="M2 8c2.7-2.4 5.3-2.4 8 0s5.3 2.4 8 0 3-1.8 4-1.2M2 14c2.7-2.4 5.3-2.4 8 0s5.3 2.4 8 0 3-1.8 4-1.2M2 20c2.7-2.4 5.3-2.4 8 0s5.3 2.4 8 0 3-1.8 4-1.2" />,
  pump: <path d="M14.7 6.3a4.5 4.5 0 0 0-6 6L3 18v3h3l5.7-5.7a4.5 4.5 0 0 0 6-6L14 13l-3-3 3.7-3.7z" />,
  bath: <><path d="M4 12h16v2a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-2z" /><path d="M6 12V5a2 2 0 0 1 4 0M7 21l-1 1.5M17 21l1 1.5" /></>,
  paint: <><rect x="3" y="3" width="14" height="6" rx="1.5" /><path d="M17 6h3v5h-8v3M10 14h4v3h-4zM11 17v4" /></>,
  solar: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M19.4 4.6l-1.8 1.8M6.4 17.6l-1.8 1.8" /></>,
};
const ICON_COLOURS = { water: '#1b8fd6', pump: '#357a20', bath: '#147a5e', paint: '#0b6fb8', solar: '#357a20' };

function IndustryIcon({ name }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={ICON_COLOURS[name]}
      strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICON_PATHS[name]}
    </svg>
  );
}

const INDUSTRIES = [
  {
    id: 'borewell', icon: 'water', short: 'Borewell Drilling', title: 'Borewell Drilling & Harvesting',
    img: '/assets/borewell.webp', alt: 'Borewell drilling rig at work by KailBrez Group',
    tag: 'Advanced drilling solutions and sustainable rainwater harvesting systems.',
    desc: 'We provide advanced borewell drilling services using state-of-the-art machinery, ensuring reliable water access. Our rainwater harvesting solutions help conserve nature’s most precious resource.',
    points: [
      'Our own dola, DTH and rotary drilling machines',
      'Deep borewell drilling for agricultural and industrial use',
      'Scientific groundwater survey and exploration',
      'Installation of rainwater harvesting systems',
      'Borewell cleaning and rejuvenation',
      'Consultancy for water management',
    ],
  },
  {
    id: 'pumps', icon: 'pump', short: 'Pipes & Pumps', title: 'Casing Pipes & Submersible Pump Solutions',
    img: '/assets/pump.webp', alt: 'Casing pipes and submersible pump supplied by KailBrez Group',
    tag: 'High-quality pipes and efficient pumping systems for all needs.',
    desc: 'We offer a wide range of high-quality casing pipes and energy-efficient submersible pumps designed for durability and optimal performance in various conditions.',
    points: [
      'PVC and MS casing pipes of all diameters',
      'High-efficiency submersible pumps',
      'Installation and maintenance services',
      'Industrial and agricultural pump solutions',
      'Customized piping solutions',
    ],
  },
  {
    id: 'sanitary', icon: 'bath', short: 'Sanitary & Hardware', title: 'Sanitary, Electrical & Hardware',
    img: '/assets/sanitary.webp', alt: 'Premium sanitary fittings and hardware at the KailBrez Group store',
    tag: 'Complete range of premium sanitary ware, electrical fittings, and hardware.',
    desc: 'Your one-stop destination for premium sanitary ware, electrical fittings, and robust hardware. We partner with top brands to ensure quality and safety.',
    points: [
      'Luxury bathroom fittings and accessories',
      'Wiring, switches, and lighting solutions',
      'Construction hardware and tools',
      'Plumbing materials and fixtures',
    ],
  },
  {
    id: 'paints', icon: 'paint', short: 'Paints & Coatings', title: 'Paints & Coatings',
    img: '/assets/paints.webp', alt: 'Exterior house painting with paints and coatings from KailBrez Group',
    tag: 'Vibrant, durable paints and protective coatings for every surface.',
    desc: 'Transform your spaces with our extensive collection of interior and exterior paints. We offer durable coatings that protect and beautify your property.',
    points: [
      'Interior and exterior wall paints',
      'Waterproofing solutions',
      'Wood and metal finishes',
      'Industrial protective coatings',
      'Color consultancy services',
    ],
  },
  {
    id: 'solar', icon: 'solar', short: 'Solar Energy', title: 'Solar Energy Systems',
    img: '/assets/solar.webp', alt: 'Rooftop solar panels installed by KailBrez Group',
    tag: 'Sustainable solar power solutions for residential and commercial use.',
    desc: 'Embrace sustainability with our cutting-edge solar energy solutions. We help you reduce energy costs while contributing to a greener planet.',
    points: [
      'Rooftop solar power plants',
      'Solar water heaters',
      'Solar street lighting',
      'On-grid and off-grid systems',
      'Maintenance and cleaning services',
    ],
  },
];

const GALLERY = [
  ['Borewell Project', 'Deep drilling execution', 0],
  ['Pump Installation', 'High-efficiency system', 1],
  ['Luxury Sanitary Ware', 'Modern bathroom design', 2],
  ['Exterior Painting', 'Premium coating finish', 3],
  ['Solar Rooftop', 'Sustainable energy solution', 4],
];

const TESTIMONIALS = [
  ['The borewell drilling service was exceptional. The team was professional, efficient, and completed the work ahead of schedule. Highly recommended!', 'Rajesh Kumar', 'Farmer'],
  ['We sourced all our sanitary and electrical fittings from KAILBREZ. The quality is top-notch and the pricing is very competitive.', 'Suresh Sharma', 'Contractor'],
  ['Their solar installation has significantly reduced our electricity bills. The after-sales support is also very responsive.', 'Amit Verma', 'Business Owner'],
];

const FAQS = [
  ['Where is KailBrez Group located and what are the opening hours?',
    'Our store is on Niwaru Road, Lalchandpura — the full address and Google Maps directions are in the Contact section below. We are open every day from 8:00 AM to 8:30 PM. Call or WhatsApp +91 8740867051.'],
  ['Who does KailBrez Group serve?',
    'We serve farmers, contractors and homeowners — from a single borewell or pump for a farm or home to complete sanitary, electrical and hardware supply for a building project. For borewell, pump and solar site work, call us to confirm service for your exact location.'],
  ['How deep should a borewell be drilled, and what affects the cost?',
    'The right borewell depth depends on the groundwater level and rock conditions at your site, which is why a site survey comes first. Cost depends on depth, drilling conditions, casing pipe type and diameter, and the pump you choose. Call +91 8740867051 for a site-specific estimate — we do not quote a fixed price without seeing the site.'],
  ['How do I choose the right submersible pump and casing pipe?',
    'Pump selection depends on borewell depth, water level, the height the water must be lifted, and daily water need for home, farm or industry. Casing pipe diameter and material should match the bore and soil conditions. Bring your borewell details to our store or WhatsApp them to us and we will help you pick the right combination.'],
  ['Do you install rooftop solar systems?',
    'Yes. KailBrez Group supplies and installs rooftop solar power plants, including on-grid and off-grid systems, solar water heaters and solar street lighting, with maintenance and cleaning support.'],
  ['What can I buy at the KailBrez Group store?',
    'Our store covers five verticals under one roof: borewell drilling and rainwater harvesting, casing pipes and submersible pumps, sanitary, electrical and hardware, interior and exterior paints and coatings, and solar energy systems.'],
];

const TEAM_FOUNDERS = [
  ['BG', 'Brijmohan Ghosliya', 'Chairman & Founder', 'A visionary leader with decades of experience, guiding the group with wisdom and integrity.'],
  ['KG', 'Kailash Ghosliya', 'Co-Founder & Director', 'Driving innovation and strategic growth, ensuring the group stays ahead of the curve.'],
];
const TEAM_EXECS = [
  ['RC', 'Ratan Choudhary', 'Operations & Projects Head', 'Ensuring seamless execution and operational excellence across all projects.'],
  ['AC', 'Ashok Choudhary', 'Technical & Engineering Head', 'Leading the technical frontier with expertise in engineering and solutions.'],
  ['VG', 'Vinod Ghosliya', 'Sales & Marketing Head', 'Spearheading brand growth and delivering exceptional customer experiences.'],
];

function WhatsAppGlyph({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22c5.46 0 9.9-4.45 9.9-9.91C21.94 6.45 17.5 2 12.04 2zm0 18.13a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 4.54 0 8.23 3.7 8.23 8.24 0 4.55-3.69 8.24-8.23 8.24zm4.52-6.16c-.25-.13-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.13.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.6.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29z" />
    </svg>
  );
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeInd, setActiveInd] = useState(() => {
    const h = (window.location.hash || '').replace('#', '');
    const idx = INDUSTRIES.findIndex((x) => x.id === h);
    return idx >= 0 ? idx : 0;
  });
  const [form, setForm] = useState({ name: '', phone: '', industry: INDUSTRIES[0].title, message: '' });
  const [formNote, setFormNote] = useState('Your details are not saved here — they go straight to WhatsApp.');
  const [sendingEmail, setSendingEmail] = useState(false);
  const [errors, setErrors] = useState({});
  const [show3D, setShow3D] = useState(false);
  const [activeNav, setActiveNav] = useState('home');
  const rootRef = useRef(null);
  const [banner, setBanner] = useState(null);
  const [bannerShown, setBannerShown] = useState(false);
  const deferredPrompt = useRef(null);
  const dismissed = useRef(false);
  const [standalone] = useState(() => (
    (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches)
    || window.navigator.standalone === true
  ));

  const showBanner = useCallback((mode) => {
    setBanner(mode);
    requestAnimationFrame(() => requestAnimationFrame(() => setBannerShown(true)));
  }, []);
  const hideBanner = useCallback(() => {
    setBannerShown(false);
    setTimeout(() => setBanner(null), 380);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!shouldLoad3D()) return undefined;
    let idleId; let timerId;
    const start = () => setShow3D(true);
    if ('requestIdleCallback' in window) idleId = window.requestIdleCallback(start, { timeout: 1800 });
    else timerId = setTimeout(start, 900);
    return () => {
      if (idleId) window.cancelIdleCallback(idleId);
      if (timerId) clearTimeout(timerId);
    };
  }, []);

  useEffect(() => {
    const ids = ['home', 'about', 'industries', 'calculator', 'team', 'gallery', 'faq', 'contact'];
    const io = new IntersectionObserver((es) => {
      es.forEach((en) => { if (en.isIntersecting) setActiveNav(en.target.id); });
    }, { rootMargin: '-38% 0px -55% 0px' });
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const io = new IntersectionObserver((es) => {
      es.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    root.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    const fine = window.matchMedia('(pointer:fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cleanups = [];
    if (fine && !reduced) {
      root.querySelectorAll('.tilt').forEach((card) => {
        const move = (e) => {
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          card.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-4px)`;
        };
        const leave = () => { card.style.transform = ''; };
        card.addEventListener('pointermove', move);
        card.addEventListener('pointerleave', leave);
        cleanups.push(() => {
          card.removeEventListener('pointermove', move);
          card.removeEventListener('pointerleave', leave);
        });
      });
    }
    return () => { io.disconnect(); cleanups.forEach((fn) => fn()); };
  }, []);

  useEffect(() => {
    if (standalone) return undefined;
    const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent)
      || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    let timer = null;
    const onBeforeInstall = (e) => {
      e.preventDefault();
      deferredPrompt.current = e;
      if (!dismissed.current) {
        timer = setTimeout(() => {
          if (!dismissed.current && deferredPrompt.current) showBanner('prompt');
        }, 900);
      }
    };
    const onInstalled = () => { deferredPrompt.current = null; hideBanner(); };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onInstalled);
    if (isIOS) timer = setTimeout(() => { if (!dismissed.current) showBanner('ios'); }, 1600);
    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, [standalone, showBanner, hideBanner]);

  const dismissBanner = () => { dismissed.current = true; hideBanner(); };
  const onInstallClick = () => {
    const promptEvent = deferredPrompt.current;
    if (!promptEvent) { dismissBanner(); return; }
    deferredPrompt.current = null;
    promptEvent.prompt();
    if (promptEvent.userChoice) promptEvent.userChoice.then(hideBanner).catch(hideBanner);
    else hideBanner();
  };
  const onInstallLink = (e) => {
    e.preventDefault();
    setMenuOpen(false);
    dismissed.current = false;
    const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent)
      || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (deferredPrompt.current) showBanner('prompt');
    else showBanner(isIOS ? 'ios' : 'manual');
  };

  const selectIndustry = (i, scrollBtn = false) => {
    setActiveInd(i);
    if (scrollBtn) {
      const btn = document.getElementById(INDUSTRIES[i].id);
      if (btn) btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  };
  const onTabKeyDown = (e, i) => {
    const last = INDUSTRIES.length - 1;
    let next = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = i === last ? 0 : i + 1;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = i === 0 ? last : i - 1;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = last;
    if (next === null) return;
    e.preventDefault();
    selectIndustry(next);
    document.getElementById(INDUSTRIES[next].id)?.focus();
  };
  const openIndustry = (i) => {
    selectIndustry(i, true);
    document.getElementById('industries')?.scrollIntoView({ behavior: 'smooth' });
  };

  const validateForm = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    else if (!validateName(form.name)) next.name = 'Name should be at least 2 characters.';
    if (!form.phone.trim()) next.phone = 'Please enter your mobile number.';
    else if (!validatePhone(form.phone)) next.phone = 'Enter a valid 10-digit mobile number.';
    setErrors(next);
    if (next.name) document.getElementById('fName')?.focus();
    else if (next.phone) document.getElementById('fPhone')?.focus();
    if (Object.keys(next).length) {
      setFormNote('Please fix the highlighted fields, then send again.');
      return false;
    }
    return true;
  };
  const updateField = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((er) => (er[key] ? { ...er, [key]: undefined } : er));
  };

  const submitWhatsApp = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    const lines = ['Hello KAILBREZ Group, I would like to make an enquiry.', `Industry: ${form.industry}`];
    if (form.name.trim()) lines.push(`Name: ${form.name.trim()}`);
    if (form.phone.trim()) lines.push(`Mobile: ${form.phone.trim()}`);
    if (form.message.trim()) lines.push(`Message: ${form.message.trim()}`);
    setFormNote('Opening WhatsApp — just press Send there. Thank you!');
    window.open(waLink(lines.join('\n')), '_blank');
  };

  const submitEmail = async () => {
    if (!validateForm()) return;
    setSendingEmail(true);
    const payload = {
      name: form.name.trim(), email: '', phone: form.phone.trim(),
      service: form.industry, message: form.message.trim(),
    };
    try {
      const { sendEmail, sendEmailFallback } = await import('./utils/emailService.js');
      const result = await sendEmail(payload);
      if (result.success) {
        setFormNote('Enquiry sent by email. Thank you — we will get back to you soon.');
      } else {
        sendEmailFallback(payload);
        setFormNote('Opening your email app — just press Send there. Thank you!');
      }
    } catch {
      const { sendEmailFallback } = await import('./utils/emailService.js');
      sendEmailFallback(payload);
      setFormNote('Opening your email app — just press Send there. Thank you!');
    } finally {
      setSendingEmail(false);
    }
  };

  const ind = INDUSTRIES[activeInd];
  const marqueeNames = INDUSTRIES.map((i) => i.short.toUpperCase());

  return (
    <div ref={rootRef}>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header className={`nav${scrolled ? ' scrolled' : ''}`} id="nav">
        <div className="wrap nav-in">
          <a className="logo" href="#home" aria-label="KAILBREZ Group home">
            <img src="/assets/logo.webp" alt="KAILBREZ" width="560" height="130" fetchPriority="high" />
          </a>
          <nav className="nav-links" aria-label="Main">
            {[['home', 'Home'], ['about', 'About'], ['industries', 'Industries'],
              ['calculator', 'Calculator'], ['team', 'Team'], ['gallery', 'Gallery'], ['faq', 'FAQ']].map(([id, label]) => (
              <a key={id} href={`#${id}`} className={activeNav === id ? 'active' : undefined}
                aria-current={activeNav === id ? 'true' : undefined}>{label}</a>
            ))}
          </nav>
          <a className="btn btn-green" href="#contact">Contact</a>
          <button type="button" className="burger" aria-label="Open menu" aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}>{menuOpen ? '✕' : '☰'}</button>
        </div>
        <nav className={`mobile-menu${menuOpen ? ' open' : ''}`} aria-label="Mobile">
          {[['#home', 'Home'], ['#about', 'About'], ['#industries', 'Industries'], ['#calculator', 'बोरवेल कैलकुलेटर'], ['#team', 'Team'],
            ['#gallery', 'Gallery'], ['#testimonials', 'Testimonials'], ['#faq', 'FAQ'], ['#contact', 'Contact']]
            .map(([href, label]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
          {!standalone && <a href="#install" onClick={onInstallLink}>Install KailBrez App</a>}
        </nav>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section className="hero" id="home">
          <div className="hero-bg" aria-hidden="true" />
          {show3D && (<Suspense fallback={null}><HeroScene /></Suspense>)}
          <div className="wrap hero-in">
            <div>
              <span className="badge"><i /> 5 INDUSTRIES · ONE GROUP</span>
              <h1>KAILBREZ<br /><span className="grad-text">GROUP</span>
                <span className="sr-only"> — Borewell Drilling, Submersible Pumps, Sanitary &amp; Hardware, Paints and Solar</span>
              </h1>
              <p className="tag">Building Trust, Creating Future</p>
              <p className="sub">A trusted name for borewell drilling, casing pipes &amp; submersible pumps, sanitary &amp; hardware, paints and rooftop solar — five industries, one group, serving farmers, contractors and homeowners.</p>
              <div className="hero-ctas">
                <a className="btn btn-green" href="#industries">Explore Industries
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
                <a className="btn btn-ghost" href={WA_GENERAL} target="_blank" rel="noopener noreferrer">WhatsApp Enquiry</a>
              </div>
              <div className="hero-proof">
                <div className="proof"><b>5</b><span>Business verticals</span></div>
                <div className="proof"><b>Open daily</b><span>8:00 AM – 8:30 PM</span></div>
                <div className="proof"><b>End-to-end</b><span>Supply, install &amp; support</span></div>
              </div>
            </div>
            <div className="hero-side" aria-hidden="true">
              <div className="float-card fc1"><b><span className="dot" style={{ background: '#4db2e8' }} />Borewell &amp; Water</b><span>Drilling · Pumps · Harvesting</span></div>
              <div className="float-card fc2"><b><span className="dot" style={{ background: '#7ac74f' }} />Solar Energy</b><span>Rooftop · On-grid · Off-grid</span></div>
              <div className="float-card fc3"><b><span className="dot" style={{ background: '#35b57f' }} />Sanitary &amp; Hardware</b><span>Fittings · Electrical · Tools</span></div>
            </div>
          </div>
          <div className="scroll-hint">SCROLL</div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...marqueeNames, ...marqueeNames].map((n, i) => (
              <span key={`${n}-${i}`}>{n} <em>◆</em></span>
            ))}
          </div>
        </div>

        <section className="sec" id="why">
          <div className="wrap">
            <div className="sec-head center reveal">
              <span className="kicker">Why Choose Us</span>
              <h2>Why customers <span className="grad-text">choose KailBrez</span></h2>
              <p>Delivering excellence through integrity, innovation, and customer-centric solutions.</p>
            </div>
            <div className="why-grid">
              <article className="why tilt reveal">
                <div className="ic"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#357a20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-3.6 8-10V5l-8-3-8 3v7c0 6.4 8 10 8 10z" /><path d="m9 11.5 2 2 4-4.5" /></svg></div>
                <h3>Trust &amp; Integrity</h3>
                <p>We build relationships based on transparency and honest business practices.</p>
              </article>
              <article className="why tilt reveal">
                <div className="ic"><svg width="30" height="30" viewBox="0 0 24 24" fill="#147a5e" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" /></svg></div>
                <h3>Premium Quality</h3>
                <p>Uncompromising standards in every product and service we offer.</p>
              </article>
              <article className="why tilt reveal">
                <div className="ic"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#1b8fd6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.8-3.4 3.4-5 6.5-5s5.7 1.6 6.5 5" /><circle cx="17.5" cy="9" r="2.6" /><path d="M17.8 15.2c2 .4 3.3 1.8 3.8 4.3" /></svg></div>
                <h3>Customer First</h3>
                <p>Your satisfaction is our priority, with dedicated support and tailored solutions.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="sec industries" id="industries">
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="kicker">Our Industries</span>
              <h2>Borewell, pumps, sanitary,<br />paints &amp; solar <span className="grad-text">under one roof</span></h2>
              <p>Five verticals under one roof for farmers, contractors and homeowners. Tap any industry to see its full details, or jump straight to{' '}
                {INDUSTRIES.map((x, i) => (
                  <span key={x.id}>
                    <a href={`#${x.id}`} onClick={() => selectIndustry(i)}
                      style={{ fontWeight: 800, color: 'var(--green2)' }}>
                      {['borewell drilling', 'pipes & pumps', 'sanitary & hardware', 'paints', 'solar'][i]}
                    </a>
                    {i < INDUSTRIES.length - 2 ? ', ' : i === INDUSTRIES.length - 2 ? ' or ' : '.'}
                  </span>
                ))}
              </p>
            </div>
            <div className="explorer reveal">
              <div className="ind-list" role="tablist" aria-label="Industries">
                {INDUSTRIES.map((x, i) => (
                  <button key={x.id} type="button" id={x.id} role="tab" aria-label={x.title}
                    aria-selected={i === activeInd} tabIndex={i === activeInd ? 0 : -1}
                    onKeyDown={(e) => onTabKeyDown(e, i)}
                    className={`ind-btn${i === activeInd ? ' active' : ''}`}
                    onClick={() => selectIndustry(i, true)}>
                    <span className="n">0{i + 1}</span>
                    <span className="ic"><IndustryIcon name={x.icon} /></span>
                    <span>{x.title}<small>{x.tag}</small></span>
                  </button>
                ))}
              </div>
              <article className="ind-panel" key={ind.id}>
                <div className="fade-swap">
                  <div className="ind-media">
                    <img src={ind.img} alt={ind.alt} width="1200" height="680" loading="lazy" decoding="async" />
                    <div className="cap"><small>VERTICAL 0{activeInd + 1} / 05</small><h3>{ind.title}</h3></div>
                  </div>
                  <div className="ind-body">
                    <p>{ind.desc}</p>
                    <ul className="ind-points">
                      {ind.points.map((p) => <li key={p}>{p}</li>)}
                    </ul>
                    <div className="ind-actions">
                      <a className="btn btn-green" target="_blank" rel="noopener noreferrer"
                        href={waLink(`Hello KAILBREZ Group, I would like to enquire about ${ind.title}.`)}>
                        Enquire about {ind.short}
                      </a>
                      <a className="btn btn-dark" href="tel:+918740867051">Call: +91 87408 67051</a>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="sec bw-sec" id="calculator">
          <div className="wrap">
            <div className="sec-head center reveal">
              <span className="kicker">Borewell Cost Calculator</span>
              <h2>बोरवेल का खर्च <span className="grad-text">पहले जानिए</span></h2>
              <p>Borewell drilling, casing, pipe aur pump ka andaaz kharcha
                Hindi calculator se turant nikaaliye — poori jaankari WhatsApp par milegi.</p>
            </div>
            <BorewellCalculator />
          </div>
        </section>

        <section className="sec" id="about">
          <div className="wrap">
            <div className="about-grid">
              <div className="about-img reveal">
                <img src="/assets/skyline.webp" alt="KailBrez Group — borewell, pumps, sanitary, paints and solar under one roof" width="1200" height="900" loading="lazy" decoding="async" />
                <div className="about-chip"><b>KailBrez Group</b><span>Building Trust, Creating Future</span></div>
              </div>
              <div className="about-copy reveal">
                <span className="kicker">Who We Are</span>
                <h2 style={{ fontSize: 'clamp(1.9rem,4vw,2.85rem)', fontWeight: 800 }}>
                  From humble beginnings to a <span className="grad-text">trusted name</span>
                </h2>
                <p>KAILBREZ Group is a dynamic and diversified conglomerate established with a vision to deliver excellence across multiple sectors. From our humble beginnings, we have grown into a trusted name in Borewell Drilling, Casing Pipes &amp; Pumps, Sanitary &amp; Hardware, Paints, and Solar Energy.</p>
                <p>Our commitment to quality, innovation, and customer satisfaction drives everything we do.</p>
                <div className="vm">
                  <div className="vm-card">
                    <h3><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#357a20" strokeWidth="2.2" aria-hidden="true"><path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>Our Vision</h3>
                    <p>To be a global leader known for integrity, innovation, and sustainable growth, creating value for our customers and community.</p>
                  </div>
                  <div className="vm-card">
                    <h3><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1b8fd6" strokeWidth="2.2" aria-hidden="true"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.4" fill="#1b8fd6" /></svg>Our Mission</h3>
                    <ul>
                      <li>Superior quality products &amp; services</li>
                      <li>Long-term relationships built on trust</li>
                      <li>Innovate with changing market needs</li>
                      <li>Sustainable, eco-friendly practices</li>
                      <li>Empower our team &amp; society</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div className="values">
              {[['01', 'Integrity', 'We conduct our business with the highest ethical standards.'],
                ['02', 'Innovation', 'We constantly seek new ways to improve and excel.'],
                ['03', 'Passion', 'We are passionate about what we do and how we do it.'],
                ['04', 'Sustainability', 'We are committed to environmentally responsible practices.']]
                .map(([num, title, text]) => (
                  <div className="value tilt reveal" key={num}>
                    <div className="num">{num}</div><h3>{title}</h3><p>{text}</p>
                  </div>
                ))}
            </div>
          </div>
        </section>

        <section className="sec team-sec" id="team">
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="kicker" style={{ color: '#b5e48c' }}>Leadership</span>
              <h2>The people behind <span className="grad-text">KAILBREZ</span></h2>
              <p>Founders, directors and the executive team guiding every vertical of the group.</p>
            </div>
            <div className="founders">
              {TEAM_FOUNDERS.map(([ini, name, role, text]) => (
                <article className="person tilt reveal" key={name}>
                  <div className="avatar">{ini}</div><h3>{name}</h3><p className="role">{role}</p><p>{text}</p>
                </article>
              ))}
            </div>
            <div className="execs">
              {TEAM_EXECS.map(([ini, name, role, text]) => (
                <article className="person tilt reveal" key={name}>
                  <div className="avatar">{ini}</div><h3>{name}</h3><p className="role">{role}</p><p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="sec" id="gallery">
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="kicker">Our Projects</span>
              <h2>Our work across <span className="grad-text">every vertical</span></h2>
              <p>A glimpse into our diverse portfolio of work. Tap any photo to open that industry&rsquo;s details.</p>
            </div>
            <div className="gallery reveal">
              {GALLERY.map(([title, sub, idx]) => (
                <button key={title} type="button" className="tile"
                  aria-label={`${title} — view ${INDUSTRIES[idx].title} details`}
                  onClick={() => openIndustry(idx)}>
                  <img src={INDUSTRIES[idx].img} alt={INDUSTRIES[idx].alt} width="600" height="500" loading="lazy" decoding="async" />
                  <span className="go">↗</span>
                  <figcaption><b>{title}</b><span>{sub}</span></figcaption>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="sec testi-sec" id="testimonials">
          <div className="wrap">
            <div className="sec-head center reveal">
              <span className="kicker">Client Testimonials</span>
              <h2>What our customers <span className="grad-text">say</span></h2>
              <p>What our valued customers have to say.</p>
            </div>
            <div className="testi-grid">
              {TESTIMONIALS.map(([quote, name, role]) => (
                <article className="testi reveal" key={name}>
                  <div className="stars" aria-label="5 star rating">★★★★★</div>
                  <p>“{quote}”</p>
                  <div className="testi-who">
                    <div className="avatar">{name[0]}</div>
                    <div><b>{name}</b><span>{role}</span></div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="sec" id="faq">
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="kicker">Frequently Asked Questions</span>
              <h2>Questions customers <span className="grad-text">ask us</span></h2>
              <p>Borewell, pumps, solar and our store — answered. Anything else, call or WhatsApp{' '}
                <a href="tel:+918740867051" style={{ fontWeight: 800, color: 'var(--green2)' }}>+91 87408 67051</a>.</p>
            </div>
            <div className="faq-list reveal">
              {FAQS.map(([q, a], i) => (
                <details className="faq" key={q} open={i === 0}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="sec contact-sec" id="contact">
          <div className="wrap contact-grid">
            <div className="reveal">
              <div className="sec-head">
                <span className="kicker" style={{ color: '#b5e48c' }}>Get in Touch</span>
                <h2>Visit us or<br /><span className="grad-text">send an enquiry</span></h2>
                <p>Find us at the address below — open daily 8:00 AM–8:30 PM. Call, WhatsApp or get directions, or send an enquiry and it will go straight to our WhatsApp.</p>
              </div>
              <div className="c-rows">
                <div className="c-row">
                  <div className="ic"><svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0z" /><circle cx="12" cy="10" r="3" /></svg></div>
                  <div><small>Visit Us</small><b>KailBrez Group, Niwaru Road, Lalchandpura, Jaipur, Rajasthan 302012</b></div>
                </div>
                <a className="c-row" href="tel:+918740867051">
                  <div className="ic"><svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.25a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 22 16.9z" /></svg></div>
                  <div><small>Call Us</small><b>+91 87408 67051</b></div>
                </a>
                <a className="c-row" href="mailto:info@kailbrez.com">
                  <div className="ic"><svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2.5" /><path d="m3 6 9 7 9-7" /></svg></div>
                  <div><small>Email Us</small><b>info@kailbrez.com</b></div>
                </a>
                <a className="c-row" href={WA_GENERAL} target="_blank" rel="noopener noreferrer">
                  <div className="ic" style={{ background: '#0e7a3e' }}><WhatsAppGlyph /></div>
                  <div><small>WhatsApp</small><b>Chat on WhatsApp</b></div>
                </a>
                <div className="c-row">
                  <div className="ic"><svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.1" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></svg></div>
                  <div><small>Opening Hours</small><b>Open Daily · 8:00 AM – 8:30 PM</b></div>
                </div>
              </div>
              <div className="map-card">
                <iframe title="KailBrez Group location map — Niwaru Road, Lalchandpura, Jaipur"
                  src="https://www.google.com/maps?q=KailBrez+Group+Niwaru+Road+Lalchandpura+Jaipur+Rajasthan+302012&output=embed"
                  loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
                <div className="map-actions">
                  <a className="btn btn-green" target="_blank" rel="noopener noreferrer"
                    href="https://www.google.com/maps/dir/?api=1&destination=KailBrez+Group+Niwaru+Road+Lalchandpura+Jaipur+Rajasthan+302012">Get Directions</a>
                  <a className="btn btn-ghost" target="_blank" rel="noopener noreferrer"
                    href="https://www.google.com/maps/search/?api=1&query=KailBrez+Group+Niwaru+Road+Lalchandpura+Jaipur+Rajasthan+302012">Review us on Google</a>
                </div>
              </div>
            </div>
            <form className="form-card reveal" onSubmit={submitWhatsApp}>
              <h3>Send an Enquiry</h3>
              <p>Fill in your details — WhatsApp will open with your message ready. Just press send.</p>
              <div className="f-grid">
                <div className="field">
                  <label htmlFor="fName">Your name</label>
                  <input id="fName" type="text" placeholder="e.g. Ramesh Kumar" autoComplete="name"
                    aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'fNameError' : undefined}
                    value={form.name} onChange={(e) => updateField('name', e.target.value)} />
                  {errors.name && <span className="field-error" id="fNameError" role="alert">{errors.name}</span>}
                </div>
                <div className="field">
                  <label htmlFor="fPhone">Mobile number</label>
                  <input id="fPhone" type="tel" placeholder="e.g. 98765 43210" autoComplete="tel"
                    inputMode="numeric" maxLength={15}
                    aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'fPhoneError' : undefined}
                    value={form.phone} onChange={(e) => updateField('phone', e.target.value)} />
                  {errors.phone && <span className="field-error" id="fPhoneError" role="alert">{errors.phone}</span>}
                </div>
                <div className="field full">
                  <label htmlFor="fIndustry">Which industry is your enquiry for?</label>
                  <select id="fIndustry" value={form.industry}
                    onChange={(e) => setForm({ ...form, industry: e.target.value })}>
                    {INDUSTRIES.map((x) => <option key={x.id} value={x.title}>{x.title}</option>)}
                    <option value="Other">Other / General Enquiry</option>
                  </select>
                </div>
                <div className="field full">
                  <label htmlFor="fMsg">Message</label>
                  <textarea id="fMsg" placeholder="Tell us your requirement — location, quantity, timing…"
                    value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                </div>
              </div>
              <button className="btn btn-green" type="submit">
                <WhatsAppGlyph size={19} /> Send Enquiry on WhatsApp
              </button>
              <button className="btn btn-email" type="button" onClick={submitEmail} disabled={sendingEmail}>
                {sendingEmail ? 'Sending…' : 'Send Enquiry by Email'}
              </button>
              <p className="form-note" role="status">{formNote}</p>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div className="foot-grid">
            <div>
              <a className="logo logo-footer" href="#home" aria-label="KAILBREZ Group home" style={{ marginBottom: 18 }}>
                <img src="/assets/logo.webp" alt="KAILBREZ" width="560" height="130" loading="lazy" decoding="async" />
              </a>
              <p style={{ maxWidth: 340, lineHeight: 1.7 }}>Building Trust, Creating Future. Borewell drilling, casing pipes &amp; submersible pumps, sanitary &amp; hardware, paints and rooftop solar for farmers, contractors and homeowners.</p>
              <address style={{ fontStyle: 'normal', lineHeight: 1.75, marginTop: 16, fontWeight: 600 }}>
                KailBrez Group<br />Niwaru Road, Lalchandpura,<br />Jaipur, Rajasthan 302012<br />
                <a href="tel:+918740867051" style={{ display: 'inline', padding: 0 }}>+91 87408 67051</a> ·{' '}
                <a href="mailto:info@kailbrez.com" style={{ display: 'inline', padding: 0 }}>info@kailbrez.com</a><br />
                Open Daily: 8:00 AM – 8:30 PM
              </address>
            </div>
            <div>
              <h4>Industries</h4>
              {INDUSTRIES.map((x, i) => (
                <a key={x.id} href={`#${x.id}`} onClick={() => selectIndustry(i)}>{x.title}</a>
              ))}
            </div>
            <div>
              <h4>Quick Links</h4>
              <a href="#about">About Us</a><a href="#team">Our Team</a><a href="#gallery">Projects</a>
              <a href="#testimonials">Testimonials</a><a href="#faq">FAQ</a><a href="#contact">Contact &amp; Directions</a>
              {!standalone && <a href="#install" onClick={onInstallLink}>Install KailBrez App</a>}
              <a href="https://www.kailbrezgroup.com" target="_blank" rel="noopener noreferrer">www.kailbrezgroup.com</a>
            </div>
          </div>
          <div className="foot-bottom">
            <span>© {new Date().getFullYear()} KAILBREZ Group. All rights reserved.</span>
            <span>KailBrez Group, Niwaru Road, Lalchandpura, Jaipur, Rajasthan 302012 · +91 87408 67051 · info@kailbrez.com</span>
          </div>
        </div>
      </footer>

      <a className="wa-float" href={WA_GENERAL} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <WhatsAppGlyph size={31} />
      </a>

      {banner && (
        <div className={`install-banner${bannerShown ? ' show' : ''}`} role="dialog" aria-label="Install the KailBrez app">
          <img src="/icons/icon-192.png" alt="" width="192" height="192" />
          <div className="ib-text">
            <b>{banner === 'ios' ? 'Add KailBrez to your Home Screen' : 'Install the KailBrez App'}</b>
            {banner === 'ios' && (
              <p>Tap the <span className="ib-steps">Share</span> button below, then choose{' '}
                <span className="ib-steps">“Add to Home Screen”</span> — the KailBrez app icon will appear on your phone.</p>
            )}
            {banner === 'manual' && (
              <p>Open your browser menu and choose <span className="ib-steps">“Install app”</span> or{' '}
                <span className="ib-steps">“Add to Home Screen”</span> to keep KailBrez one tap away.</p>
            )}
            {banner === 'prompt' && (
              <p>Borewell, pumps, sanitary, paints &amp; solar — call, WhatsApp or send an enquiry in one tap, right from your home screen.</p>
            )}
            <div className="ib-actions">
              <button type="button" className="ib-install" onClick={onInstallClick}>
                {banner === 'prompt' ? 'Install App' : 'Got it'}
              </button>
              <button type="button" className="ib-later" onClick={dismissBanner}>Not now</button>
            </div>
          </div>
          <button type="button" className="ib-close" aria-label="Dismiss install banner" onClick={dismissBanner}>✕</button>
        </div>
      )}

      <div className="call-bar">
        <a className="call" href="tel:+918740867051">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.25a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 22 16.9z" /></svg>
          Call Now
        </a>
        <a className="wa" href={WA_GENERAL} target="_blank" rel="noopener noreferrer">WhatsApp</a>
      </div>
    </div>
  );
}
