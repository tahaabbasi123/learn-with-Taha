'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { apiUrl } from '@/lib/api';
import {
  Phone, BookOpen, Mic, Brain, Languages, Clock, Users,
  UserCheck, Award, CheckCircle, Star, Copy, Send,
  ChevronDown, X, GraduationCap, Medal, Mail, Globe, Info,
  Zap, Shield, Heart, MessageCircle,
} from 'lucide-react';

/* ═══════════════════════════════════════════════════════════
   ICON MAP
   ═══════════════════════════════════════════════════════════ */
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  BookOpen, Mic, Brain, Languages, Clock, Users, UserCheck, Award, Globe, Zap, Shield, Heart,
};

/* ═══════════════════════════════════════════════════════════
   COLOR SCHEME — Neon Blue Space (NO GREEN)
   ═══════════════════════════════════════════════════════════ */
const C = {
  bg: '#050508',
  deep: '#0A0A10',
  surface: '#111118',
  surfaceLt: '#1A1A24',
  neon: '#00B4FF',
  neonDark: '#0088CC',
  neonGlow: '#00D4FF',
  white: '#F0F0F5',
  grey: '#8888A0',
  greyDark: '#55556A',
  glassBg: 'rgba(0, 180, 255, 0.04)',
  glassBorder: 'rgba(0, 180, 255, 0.10)',
  neonGlass: 'rgba(0, 180, 255, 0.08)',
  neonBorder: 'rgba(0, 180, 255, 0.20)',
  danger: '#FF3B5C',
};

/* ═══════════════════════════════════════════════════════════
   DEFAULTS
   ═══════════════════════════════════════════════════════════ */
const DEFAULTS: Record<string, string> = {
  site_name: 'Learn with Taha',
  phone_number: '+92 300 1234567',
  phone_link: '923001234567',
  contact_email: 'contact@learnwithtaha.com',
  contact_global_reach: 'Online Worldwide',
  image_logo: '/logo.svg',
  image_tutor: '/images/tutor.png',
  image_hero_bg: '/images/hero-bg.png',
  hero_badge: 'Certified Hafiz & Online Tutor',
  hero_title: 'Learn Quran Online with',
  hero_highlight: 'Hafiz Taha',
  hero_subtitle: 'Personalized Tajweed & Memorization Classes for All Ages. Connect with the Holy Quran from the comfort of your home with expert guidance.',
  about_badge: 'Certified Hafiz-ul-Quran',
  about_heading: "Assalamu Alaikum! I'm",
  about_name: 'Taha',
  about_para1: 'I am a certified Hafiz (one who has memorized the entire Holy Quran) with over 8 years of experience in teaching Quran recitation, Tajweed, and memorization to students of all ages across the globe.',
  about_para2: 'My passion is helping students develop a deep, meaningful connection with the Holy Quran. I believe that every student deserves personalized attention, which is why all my classes are conducted one-on-one.',
  about_para3: "Whether you're a beginner or an advanced student seeking to perfect your memorization and recitation, I'm here to guide you on this beautiful journey.",
  about_experience_years: '8+',
  about_experience_label: 'Years of Teaching Experience',
  about_check1: 'Ijazah Certified',
  about_check2: '500+ Students Taught',
  about_check3: 'Native Arabic Speaker',
  about_check4: 'Flexible Schedule',
  pricing_title: 'Pricing Plans',
  pricing_subtitle: 'Choose a plan that fits your learning goals. Start with a free trial class.',
  testimonials_title: 'Student Testimonials',
  testimonials_subtitle: 'Hear what our students and their parents have to say.',
  courses_title: 'Courses Offered',
  courses_subtitle: 'Comprehensive Quran education programs designed for students of all levels.',
  whyus_title: 'Why Choose Us',
  whyus_subtitle: 'We combine traditional Islamic teaching methods with modern online learning.',
};

/* ═══════════════════════════════════════════════════════════
   SVG ICONS
   ═══════════════════════════════════════════════════════════ */
function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function QuranIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
      <path d="M8 7h6" /><path d="M8 11h4" />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════
   IMAGE URL RESOLVER
   ═══════════════════════════════════════════════════════════ */
function resolveImageUrl(path: string): string {
  if (!path) return '';
  if (path.startsWith('/uploads/')) return apiUrl(path);
  return path;
}

/* ═══════════════════════════════════════════════════════════
   3D WIREFRAME CUBE (CSS-only, rotating)
   ═══════════════════════════════════════════════════════════ */
function WireframeCube() {
  const faceBase: React.CSSProperties = {
    position: 'absolute', width: '100%', height: '100%',
    border: `1px solid ${C.neonBorder}`,
    background: 'transparent',
  };
  return (
    <div className="cube-scene" style={{ width: 80, height: 80, perspective: 300 }}>
      <div className="cube" style={{
        width: '100%', height: '100%', position: 'relative',
        transformStyle: 'preserve-3d',
        animation: 'cubeRotate 12s linear infinite',
      }}>
        <div style={{ ...faceBase, transform: 'rotateY(0deg) translateZ(40px)' }} />
        <div style={{ ...faceBase, transform: 'rotateY(90deg) translateZ(40px)' }} />
        <div style={{ ...faceBase, transform: 'rotateY(180deg) translateZ(40px)' }} />
        <div style={{ ...faceBase, transform: 'rotateY(-90deg) translateZ(40px)' }} />
        <div style={{ ...faceBase, transform: 'rotateX(90deg) translateZ(40px)' }} />
        <div style={{ ...faceBase, transform: 'rotateX(-90deg) translateZ(40px)' }} />
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   SPACE BACKGROUND (Canvas-based)
   ═══════════════════════════════════════════════════════════ */
function SpaceBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Stars
    const stars: { x: number; y: number; r: number; brightness: number; speed: number; color: string }[] = [];
    for (let i = 0; i < 280; i++) {
      const isBlue = Math.random() > 0.6;
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.8 + 0.3,
        brightness: Math.random(),
        speed: Math.random() * 0.02 + 0.005,
        color: isBlue ? C.neon : '#ffffff',
      });
    }

    // Shooting stars
    const shootingStars: { x: number; y: number; len: number; speed: number; angle: number; life: number; maxLife: number }[] = [];
    const spawnShootingStar = () => {
      shootingStars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height * 0.5,
        len: Math.random() * 80 + 40,
        speed: Math.random() * 6 + 4,
        angle: (Math.PI / 6) + Math.random() * (Math.PI / 6),
        life: 0,
        maxLife: Math.random() * 40 + 30,
      });
    };

    // Nebulae (pulsing radial gradients)
    const nebulae = [
      { x: canvas.width * 0.2, y: canvas.height * 0.3, r: 200, hue: 200, phase: 0 },
      { x: canvas.width * 0.8, y: canvas.height * 0.6, r: 250, hue: 220, phase: 2 },
      { x: canvas.width * 0.5, y: canvas.height * 0.8, r: 180, hue: 190, phase: 4 },
    ];

    let time = 0;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.01;

      // Draw nebulae
      nebulae.forEach(n => {
        const pulse = 0.6 + Math.sin(time * 0.5 + n.phase) * 0.4;
        const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r * pulse);
        grad.addColorStop(0, `rgba(0, 120, 255, 0.06)`);
        grad.addColorStop(0.5, `rgba(0, 80, 200, 0.03)`);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(n.x - n.r, n.y - n.r, n.r * 2, n.r * 2);
      });

      // Draw stars
      stars.forEach(s => {
        s.brightness += s.speed;
        const alpha = 0.3 + Math.abs(Math.sin(s.brightness)) * 0.7;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.color === C.neon
          ? `rgba(0, 180, 255, ${alpha})`
          : `rgba(255, 255, 255, ${alpha})`;
        ctx.fill();
        // Glow for larger stars
        if (s.r > 1.2) {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r * 3, 0, Math.PI * 2);
          ctx.fillStyle = s.color === C.neon
            ? `rgba(0, 180, 255, ${alpha * 0.1})`
            : `rgba(255, 255, 255, ${alpha * 0.08})`;
          ctx.fill();
        }
      });

      // Spawn shooting stars occasionally
      if (Math.random() < 0.008) spawnShootingStar();

      // Draw shooting stars
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const ss = shootingStars[i];
        ss.life++;
        ss.x += Math.cos(ss.angle) * ss.speed;
        ss.y += Math.sin(ss.angle) * ss.speed;
        const progress = ss.life / ss.maxLife;
        const alpha = progress < 0.5 ? progress * 2 : (1 - progress) * 2;

        const tailX = ss.x - Math.cos(ss.angle) * ss.len;
        const tailY = ss.y - Math.sin(ss.angle) * ss.len;
        const grad = ctx.createLinearGradient(tailX, tailY, ss.x, ss.y);
        grad.addColorStop(0, 'rgba(0, 180, 255, 0)');
        grad.addColorStop(1, `rgba(0, 212, 255, ${alpha})`);
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(ss.x, ss.y);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Head glow
        ctx.beginPath();
        ctx.arc(ss.x, ss.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 212, 255, ${alpha})`;
        ctx.fill();

        if (ss.life >= ss.maxLife) shootingStars.splice(i, 1);
      }

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 z-0 pointer-events-none" style={{ opacity: 0.6 }} />;
}

/* ═══════════════════════════════════════════════════════════
   TOAST
   ═══════════════════════════════════════════════════════════ */
function Toast({ message, show }: { message: string; show: boolean }) {
  return (
    <div className={`fixed bottom-4 right-4 left-4 sm:left-auto sm:bottom-8 sm:right-8 border text-white px-5 py-3 sm:px-6 sm:py-4 rounded-xl shadow-2xl z-[3000] flex items-center gap-3 text-sm sm:text-base transition-all duration-500 ${show ? 'translate-x-0 opacity-100' : 'translate-x-[150%] opacity-0'}`}
      style={{ background: C.deep, borderColor: `${C.neon}30` }}>
      <CheckCircle className="w-5 h-5" style={{ color: C.neon }} />
      <span>{message}</span>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   NEON DIVIDER
   ═══════════════════════════════════════════════════════════ */
function NeonDivider() {
  return (
    <div className="flex items-center justify-center py-4">
      <div className="h-px flex-1 max-w-[200px]" style={{ background: `linear-gradient(90deg, transparent, ${C.neon}40, transparent)` }} />
      <div className="w-2 h-2 rounded-full mx-4" style={{ background: C.neon, boxShadow: `0 0 10px ${C.neon}` }} />
      <div className="h-px flex-1 max-w-[200px]" style={{ background: `linear-gradient(90deg, transparent, ${C.neon}40, transparent)` }} />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   MAIN PAGE COMPONENT
   ═══════════════════════════════════════════════════════════ */
export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [navbarScrolled, setNavbarScrolled] = useState(false);
  const [enrollModalOpen, setEnrollModalOpen] = useState(false);
  const [enrollCourseName, setEnrollCourseName] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  const [toastShow, setToastShow] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formSubmitting, setFormSubmitting] = useState(false);
  const particlesRef = useRef<HTMLDivElement>(null);
  const matrixRef = useRef<HTMLDivElement>(null);

  /* ─── Content from database ─── */
  const [siteSettings, setSiteSettings] = useState<Record<string, string>>(DEFAULTS);
  const [dbCourses, setDbCourses] = useState<{ id: string; title: string; description: string; icon: string; order: number }[]>([]);
  const [dbFeatures, setDbFeatures] = useState<{ id: string; title: string; description: string; icon: string; order: number }[]>([]);
  const [dbTestimonials, setDbTestimonials] = useState<{ id: string; text: string; name: string; role: string; rating: number; order: number }[]>([]);
  const [dbPlans, setDbPlans] = useState<{ id: string; name: string; price: string; period: string; description: string; features: string[]; highlighted: boolean; badge: string | null; order: number }[]>([]);

  // Helper to get settings with fallback
  const s = useCallback((key: string) => siteSettings[key] || DEFAULTS[key] || '', [siteSettings]);

  const PHONE_NUMBER = s('phone_number');
  const PHONE_LINK = s('phone_number').replace(/[^0-9]/g, '') || s('phone_link');
  const WHATSAPP_BASE = `https://wa.me/${PHONE_LINK}`;

  /* ─── Fetch content from database ─── */
  const fetchContent = useCallback(() => {
    fetch(apiUrl('/api/content'))
      .then(r => r.json())
      .then(data => {
        if (data.settings) setSiteSettings(prev => ({ ...DEFAULTS, ...data.settings }));
        if (data.courses) setDbCourses(data.courses);
        if (data.features) setDbFeatures(data.features);
        if (data.testimonials) setDbTestimonials(data.testimonials);
        if (data.pricingPlans) setDbPlans(data.pricingPlans);
      })
      .catch(() => { /* use defaults */ });
  }, []);

  useEffect(() => { fetchContent(); }, [fetchContent]);

  // Re-fetch when user returns from another tab (e.g., admin)
  useEffect(() => {
    const handler = () => { if (document.visibilityState === 'visible') fetchContent(); };
    document.addEventListener('visibilitychange', handler);
    return () => document.removeEventListener('visibilitychange', handler);
  }, [fetchContent]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg); setToastShow(true);
    setTimeout(() => setToastShow(false), 3000);
  }, []);

  const copyPhoneNumber = useCallback(() => {
    navigator.clipboard.writeText(PHONE_NUMBER).then(() => showToast('Phone number copied!')).catch(() => {
      const ta = document.createElement('textarea'); ta.value = PHONE_NUMBER;
      document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta);
      showToast('Phone number copied!');
    });
  }, [showToast, PHONE_NUMBER]);

  /* ─── IntersectionObserver with re-observe on data changes ─── */
  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.fade-in, .slide-left, .slide-right, .scale-in').forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [dbCourses, dbFeatures, dbTestimonials, dbPlans, siteSettings]);

  useEffect(() => {
    const h = () => setNavbarScrolled(window.pageYOffset > 50);
    window.addEventListener('scroll', h); return () => window.removeEventListener('scroll', h);
  }, []);

  /* ─── Floating particles ─── */
  useEffect(() => {
    if (!particlesRef.current) return;
    const c = particlesRef.current; c.innerHTML = '';
    for (let i = 0; i < 30; i++) {
      const p = document.createElement('div');
      const isWhite = Math.random() > 0.6;
      p.className = `particle${isWhite ? ' white' : ''}`;
      p.style.left = `${Math.random() * 100}%`;
      p.style.animationDuration = `${Math.random() * 12 + 10}s`;
      p.style.animationDelay = `${Math.random() * 12}s`;
      const sz = `${Math.random() * 4 + 2}px`;
      p.style.width = sz; p.style.height = sz;
      c.appendChild(p);
    }
  }, []);

  /* ─── Matrix rain characters ─── */
  useEffect(() => {
    if (!matrixRef.current) return;
    const container = matrixRef.current;
    container.innerHTML = '';
    const chars = 'قرآناللهأبجد01';
    const columns = Math.floor(window.innerWidth / 20);
    for (let i = 0; i < Math.min(columns, 60); i++) {
      const col = document.createElement('div');
      col.className = 'matrix-col';
      col.style.left = `${(i / Math.min(columns, 60)) * 100}%`;
      col.style.animationDuration = `${Math.random() * 8 + 6}s`;
      col.style.animationDelay = `${Math.random() * 5}s`;
      col.style.setProperty('--matrix-char', `"${chars[Math.floor(Math.random() * chars.length)]}"`);
      let text = '';
      for (let j = 0; j < 15; j++) {
        text += chars[Math.floor(Math.random() * chars.length)] + '\n';
      }
      col.textContent = text;
      container.appendChild(col);
    }
  }, []);

  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape') { setEnrollModalOpen(false); } };
    document.addEventListener('keydown', h); return () => document.removeEventListener('keydown', h);
  }, []);

  useEffect(() => {
    document.body.style.overflow = enrollModalOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [enrollModalOpen]);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setFormSubmitting(true);
    try {
      const res = await fetch(apiUrl('/api/contact'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setFormSubmitted(true);
        showToast('JazakAllah! Message sent successfully.');
        setTimeout(() => { setFormData({ name: '', email: '', message: '' }); setFormSubmitted(false); }, 5000);
      } else {
        showToast('Failed to send. Please try again.');
      }
    } catch {
      showToast('Failed to send. Please try again.');
    } finally { setFormSubmitting(false); }
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
  };

  const showEnrollModal = (n: string) => { setEnrollCourseName(n); setEnrollModalOpen(true); };

  // Testimonials fallback
  const testimonials = dbTestimonials.length > 0 ? dbTestimonials : [
    { text: "Alhamdulillah, Hafiz Taha has been an incredible teacher for my children. His patience and dedication to teaching Tajweed is unmatched. My kids have improved so much in just a few months!", name: 'Ahmed K.', role: 'Parent from USA', rating: 5, id: '0', order: 0 },
    { text: "I started my Hifz journey with Hafiz Taha 2 years ago, and I'm now halfway through the Quran. His memorization techniques and constant encouragement keep me motivated. Highly recommended!", name: 'Fatima S.', role: 'Student from UK', rating: 5, id: '1', order: 1 },
    { text: "As an adult learner, I was nervous about starting Quran classes. Hafiz Taha made me feel comfortable from day one. His teaching style is clear, and he explains everything with such wisdom.", name: 'Ibrahim M.', role: 'Student from Canada', rating: 5, id: '2', order: 2 },
  ];

  // Courses fallback
  const courses = dbCourses.length > 0 ? dbCourses.map(c => ({
    icon: iconMap[c.icon] || BookOpen, title: c.title, description: c.description,
  })) : [
    { icon: BookOpen, title: 'Noorani Qaida', description: 'The foundation of Quranic learning. Perfect for beginners and children to learn Arabic letters, pronunciation, and basic reading skills.' },
    { icon: Mic, title: 'Tajweed & Recitation', description: 'Master the art of beautiful Quran recitation. Learn the rules of Tajweed and apply them to recite the Quran as it was revealed.' },
    { icon: Brain, title: 'Hifz (Memorization)', description: 'A structured program for memorizing the Holy Quran with proper retention techniques, regular revision, and spiritual guidance.' },
    { icon: Languages, title: 'Quran Translation', description: 'Understand the meanings and messages of the Holy Quran. Learn Arabic vocabulary and translation to deepen your connection.' },
  ];

  // Features fallback
  const features = dbFeatures.length > 0 ? dbFeatures.map(f => ({
    icon: iconMap[f.icon] || Clock, title: f.title, description: f.description,
  })) : [
    { icon: Clock, title: 'Flexible Timings', description: 'Schedule classes at your convenience. We accommodate all time zones and work around your busy schedule.' },
    { icon: Users, title: '1-on-1 Sessions', description: 'Personalized attention in every class. Your learning pace and needs are our top priority.' },
    { icon: UserCheck, title: 'Male & Female Tutors', description: 'We have qualified male and female tutors available to ensure comfort for all students.' },
    { icon: Award, title: 'Ijazah Certificate', description: 'Upon completion, receive a certified Ijazah recognizing your achievement and authorization.' },
  ];

  // Pricing fallback
  const pricingPlans = dbPlans.length > 0 ? dbPlans : [
    { id: 'f1', name: 'Free Trial', price: 'Free', period: '', description: 'Try a class before committing', features: ['1 Free Trial Class', 'No Commitment Required', 'Meet Your Teacher', 'Assess Your Level'], highlighted: false, badge: null, order: 0 },
    { id: 'b1', name: 'Basic', price: '$30', period: '/month', description: 'Great for casual learners', features: ['4 Classes per Month', '1-on-1 Sessions', 'Tajweed Basics', 'Flexible Schedule'], highlighted: false, badge: null, order: 1 },
    { id: 's1', name: 'Standard', price: '$50', period: '/month', description: 'Most popular choice for serious learners', features: ['8 Classes per Month', '1-on-1 Sessions', 'Tajweed & Hifz', 'Progress Reports', 'Priority Scheduling'], highlighted: true, badge: 'Most Popular', order: 2 },
    { id: 'p1', name: 'Premium', price: '$80', period: '/month', description: 'Intensive program for dedicated students', features: ['12 Classes per Month', '1-on-1 Sessions', 'Full Tajweed & Hifz', 'Weekly Progress Reports', 'Priority Scheduling', 'Ijazah Preparation'], highlighted: false, badge: null, order: 3 },
  ];

  const NAV_BG = navbarScrolled ? 'rgba(5,5,8,0.98)' : 'rgba(5,5,8,0.92)';

  return (
    <div className="min-h-screen flex flex-col" style={{ fontFamily: 'var(--font-body), Poppins, sans-serif', background: C.bg, color: C.white }}>

      {/* ═══ GLOBAL CSS ═══ */}
      <style>{`
        /* Gradient text */
        .gradient-text {
          background: linear-gradient(135deg, ${C.neon}, ${C.neonGlow});
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        /* Glitch text effect */
        .glitch {
          position: relative;
        }
        .glitch::before, .glitch::after {
          content: attr(data-text);
          position: absolute;
          left: 0; top: 0;
          width: 100%; height: 100%;
        }
        .glitch::before {
          animation: glitch-1 3s infinite linear alternate-reverse;
          clip-path: polygon(0 0, 100% 0, 100% 33%, 0 33%);
          -webkit-text-fill-color: ${C.neon};
        }
        .glitch::after {
          animation: glitch-2 3s infinite linear alternate-reverse;
          clip-path: polygon(0 67%, 100% 67%, 100% 100%, 0 100%);
          -webkit-text-fill-color: ${C.neonGlow};
        }
        @keyframes glitch-1 {
          0%, 90% { transform: translate(0); }
          92% { transform: translate(-2px, 1px); }
          94% { transform: translate(2px, -1px); }
          96% { transform: translate(-1px, 2px); }
          98% { transform: translate(1px, -2px); }
          100% { transform: translate(0); }
        }
        @keyframes glitch-2 {
          0%, 90% { transform: translate(0); }
          91% { transform: translate(2px, -1px); }
          93% { transform: translate(-2px, 1px); }
          95% { transform: translate(1px, 2px); }
          97% { transform: translate(-1px, -2px); }
          100% { transform: translate(0); }
        }

        /* Scanlines */
        .scanlines::after {
          content: '';
          position: absolute;
          inset: 0;
          background: repeating-linear-gradient(
            0deg, transparent, transparent 2px,
            rgba(0,0,0,0.06) 2px, rgba(0,0,0,0.06) 4px
          );
          pointer-events: none;
          z-index: 1;
        }

        /* Card 3D hover */
        .card-3d {
          perspective: 800px;
        }
        .card-3d-inner {
          transition: transform 0.5s ease;
        }
        .card-3d:hover .card-3d-inner {
          transform: rotateY(3deg) rotateX(2deg) scale(1.02);
        }
        .card-shine::before {
          content: '';
          position: absolute;
          top: -50%; left: -50%;
          width: 200%; height: 200%;
          background: linear-gradient(
            45deg, transparent 30%,
            rgba(0, 180, 255, 0.03) 50%,
            transparent 70%
          );
          transform: rotate(45deg);
          transition: all 0.5s;
          opacity: 0;
          pointer-events: none;
        }
        .card-shine:hover::before {
          opacity: 1;
          transform: rotate(45deg) translateY(-30%);
        }

        /* Floating particles */
        .particle {
          position: absolute;
          border-radius: 50%;
          background: ${C.neon};
          opacity: 0.3;
          animation: particleFloat linear infinite;
          pointer-events: none;
        }
        .particle.white {
          background: rgba(255,255,255,0.5);
        }
        @keyframes particleFloat {
          0% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
          10% { opacity: 0.3; }
          90% { opacity: 0.3; }
          100% { transform: translateY(-10vh) rotate(720deg); opacity: 0; }
        }

        /* Matrix rain */
        .matrix-col {
          position: absolute;
          top: -100%;
          font-family: monospace;
          font-size: 14px;
          color: ${C.neon};
          opacity: 0.08;
          white-space: pre-wrap;
          writing-mode: vertical-rl;
          animation: matrixFall linear infinite;
          pointer-events: none;
        }
        @keyframes matrixFall {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(200vh); }
        }

        /* Animations */
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes bounce-scroll {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(10px); }
        }
        @keyframes cubeRotate {
          0% { transform: rotateX(0deg) rotateY(0deg); }
          100% { transform: rotateX(360deg) rotateY(360deg); }
        }
        @keyframes wa-pulse {
          0% { box-shadow: 0 0 0 0 rgba(37,211,102,0.5); }
          70% { box-shadow: 0 0 0 18px rgba(37,211,102,0); }
          100% { box-shadow: 0 0 0 0 rgba(37,211,102,0); }
        }
        @keyframes wa-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        .wa-float {
          animation: wa-float 2s ease-in-out infinite, wa-pulse 2s ease-in-out infinite;
        }

        /* Aurora overlay */
        .aurora-overlay {
          position: fixed;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          background: linear-gradient(
            180deg,
            rgba(0, 180, 255, 0.03) 0%,
            transparent 30%,
            transparent 70%,
            rgba(0, 180, 255, 0.02) 100%
          );
          animation: auroraShift 15s ease-in-out infinite alternate;
        }
        @keyframes auroraShift {
          0% { opacity: 0.4; }
          50% { opacity: 0.7; }
          100% { opacity: 0.4; }
        }

        /* Space grid overlay */
        .space-grid {
          position: fixed;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          background-image:
            linear-gradient(rgba(0,180,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,180,255,0.03) 1px, transparent 1px);
          background-size: 60px 60px;
          animation: gridPulse 8s ease-in-out infinite alternate;
        }
        @keyframes gridPulse {
          0% { opacity: 0.3; }
          100% { opacity: 0.6; }
        }

        /* Nebula CSS elements */
        .nebula-css {
          position: fixed;
          border-radius: 50%;
          pointer-events: none;
          z-index: 0;
          filter: blur(80px);
          animation: nebulaPulse 10s ease-in-out infinite alternate;
        }
        @keyframes nebulaPulse {
          0% { transform: scale(1); opacity: 0.15; }
          100% { transform: scale(1.3); opacity: 0.25; }
        }

        /* Galaxy spiral */
        .galaxy-spiral {
          position: fixed;
          width: 400px;
          height: 400px;
          border-radius: 50%;
          pointer-events: none;
          z-index: 0;
          background: conic-gradient(
            from 0deg,
            transparent 0deg,
            rgba(0,180,255,0.05) 60deg,
            transparent 120deg,
            rgba(0,136,204,0.04) 200deg,
            transparent 280deg,
            rgba(0,212,255,0.03) 340deg,
            transparent 360deg
          );
          animation: galaxySpin 40s linear infinite;
        }
        @keyframes galaxySpin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        /* Space debris */
        .space-debris {
          position: fixed;
          width: 3px;
          height: 3px;
          border-radius: 50%;
          background: rgba(0,180,255,0.2);
          pointer-events: none;
          z-index: 0;
          animation: debrisFloat 20s linear infinite;
        }
        @keyframes debrisFloat {
          0% { transform: translate(0, 0) rotate(0deg); opacity: 0.2; }
          25% { transform: translate(50px, -30px) rotate(90deg); opacity: 0.5; }
          50% { transform: translate(-20px, -60px) rotate(180deg); opacity: 0.2; }
          75% { transform: translate(30px, -90px) rotate(270deg); opacity: 0.4; }
          100% { transform: translate(0, -120px) rotate(360deg); opacity: 0.2; }
        }

        /* Section animations */
        .fade-in { opacity: 0; transform: translateY(30px); transition: all 0.8s ease; }
        .fade-in.visible { opacity: 1; transform: translateY(0); }
        .slide-left { opacity: 0; transform: translateX(-40px); transition: all 0.8s ease; }
        .slide-left.visible { opacity: 1; transform: translateX(0); }
        .slide-right { opacity: 0; transform: translateX(40px); transition: all 0.8s ease; }
        .slide-right.visible { opacity: 1; transform: translateX(0); }
        .scale-in { opacity: 0; transform: scale(0.9); transition: all 0.8s ease; }
        .scale-in.visible { opacity: 1; transform: scale(1); }

        .section-padding { padding: 80px 0; }
        @media(min-width: 768px) { .section-padding { padding: 120px 0; } }

        .section-header { text-align: center; margin-bottom: 60px; }
        .section-title {
          font-size: 2rem; font-weight: 800; margin-bottom: 16px;
          font-family: var(--font-heading), 'Playfair Display', serif;
        }
        @media(min-width: 768px) { .section-title { font-size: 2.5rem; } }
        .section-subtitle {
          font-size: 1.05rem; max-width: 600px; margin: 0 auto; line-height: 1.7;
        }

        /* Buttons */
        .btn {
          display: inline-flex; align-items: center; justify-content: center; gap: 8px;
          border-radius: 12px; font-weight: 600; transition: all 0.3s ease; cursor: pointer;
          border: none; outline: none; text-decoration: none;
        }
        .btn-primary {
          background: linear-gradient(135deg, ${C.neon}, ${C.neonDark});
          color: #fff; box-shadow: 0 4px 20px rgba(0,180,255,0.3);
        }
        .btn-primary:hover {
          box-shadow: 0 6px 30px rgba(0,180,255,0.5);
          transform: translateY(-2px);
        }
        .btn-secondary {
          background: ${C.neonGlass}; color: ${C.neon};
          border: 1px solid ${C.neonBorder};
        }
        .btn-secondary:hover {
          background: rgba(0,180,255,0.15);
          transform: translateY(-2px);
        }
        .btn-call {
          background: linear-gradient(135deg, ${C.neon}, ${C.neonDark});
          color: #fff; box-shadow: 0 4px 20px rgba(0,180,255,0.3);
        }
        .btn-call:hover { box-shadow: 0 6px 30px rgba(0,180,255,0.5); transform: translateY(-2px); }
        .btn-whatsapp {
          background: #25D366; color: #fff; box-shadow: 0 4px 20px rgba(37,211,102,0.3);
        }
        .btn-whatsapp:hover { box-shadow: 0 6px 30px rgba(37,211,102,0.5); transform: translateY(-2px); }

        /* Scrollbar */
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: ${C.bg}; }
        ::-webkit-scrollbar-thumb { background: ${C.greyDark}; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: ${C.grey}; }

        /* Phone ring */
        @keyframes phone-ring {
          0%, 100% { transform: rotate(0); }
          10% { transform: rotate(15deg); }
          20% { transform: rotate(-15deg); }
          30% { transform: rotate(10deg); }
          40% { transform: rotate(-10deg); }
          50% { transform: rotate(0); }
        }
      `}</style>

      {/* ═══ SPACE BACKGROUND LAYERS ═══ */}
      <SpaceBackground />
      <div className="aurora-overlay" />
      <div className="space-grid" />
      {/* Nebula CSS elements */}
      <div className="nebula-css" style={{ top: '10%', left: '5%', width: 350, height: 350, background: `radial-gradient(circle, rgba(0,180,255,0.15), transparent)` }} />
      <div className="nebula-css" style={{ top: '50%', right: '10%', width: 300, height: 300, background: `radial-gradient(circle, rgba(0,136,204,0.12), transparent)`, animationDelay: '-5s' }} />
      <div className="nebula-css" style={{ bottom: '5%', left: '30%', width: 400, height: 400, background: `radial-gradient(circle, rgba(0,212,255,0.1), transparent)`, animationDelay: '-8s' }} />
      {/* Galaxy spiral */}
      <div className="galaxy-spiral" style={{ top: '20%', right: '-100px' }} />
      {/* Space debris */}
      {[...Array(8)].map((_, i) => (
        <div key={i} className="space-debris" style={{
          top: `${10 + Math.random() * 80}%`,
          left: `${Math.random() * 100}%`,
          animationDuration: `${15 + Math.random() * 15}s`,
          animationDelay: `${Math.random() * 10}s`,
        }} />
      ))}

      {/* ═══ NAVBAR ═══ */}
      <nav className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-500 border-b`}
        style={{ background: NAV_BG, borderBottomColor: C.glassBorder, padding: navbarScrolled ? '10px 0' : '16px 0', boxShadow: navbarScrolled ? '0 4px 30px rgba(0,0,0,0.5)' : 'none' }}>
        <div className="max-w-[1200px] mx-auto px-5 flex items-center justify-between">
          <button onClick={() => scrollToSection('home')} className="flex items-center gap-3 group">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:shadow-lg overflow-hidden"
              style={{ background: `linear-gradient(135deg, ${C.neon}, ${C.neonDark})`, boxShadow: `0 4px 15px rgba(0,180,255,0.3)` }}>
              {s('image_logo') && s('image_logo') !== '/logo.svg'
                ? <img src={resolveImageUrl(s('image_logo'))} alt="Logo" className="w-full h-full object-cover" />
                : <QuranIcon className="w-6 h-6 text-white" />}
            </div>
            <span className="text-lg sm:text-2xl font-bold" style={{ fontFamily: 'var(--font-heading), Playfair Display, serif', color: C.white }}>
              Learn with <span className="gradient-text">Taha</span>
            </span>
          </button>
          <ul className="hidden lg:flex items-center gap-9">
            {['home', 'about', 'courses', 'why-us', 'testimonials', 'pricing', 'contact'].map((id) => (
              <li key={id}>
                <button onClick={() => scrollToSection(id)}
                  className="font-medium text-[0.95rem] relative py-1.5 transition-colors duration-300 group"
                  style={{ color: C.grey }}>
                  {id === 'why-us' ? 'Why Us' : id.charAt(0).toUpperCase() + id.slice(1)}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full"
                    style={{ background: `linear-gradient(90deg, ${C.neon}, ${C.neonGlow})` }} />
                </button>
              </li>
            ))}
          </ul>
          <a href={`tel:${PHONE_LINK}`} className="hidden lg:flex items-center gap-2 font-semibold text-[0.95rem]" style={{ color: C.neon }}>
            <Phone className="w-4 h-4" style={{ animation: 'phone-ring 2s infinite' }} /><span>{PHONE_NUMBER}</span>
          </a>
          <button className="lg:hidden flex flex-col gap-1.5 p-1.5" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu">
            <span className={`w-6 h-0.5 rounded transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} style={{ background: C.white }} />
            <span className={`w-6 h-0.5 rounded transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`} style={{ background: C.white }} />
            <span className={`w-6 h-0.5 rounded transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} style={{ background: C.white }} />
          </button>
        </div>
        <ul className={`lg:hidden absolute top-full left-0 right-0 flex flex-col px-6 py-6 gap-5 border-b transition-all duration-300 ${mobileMenuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0 overflow-hidden pointer-events-none'}`}
          style={{ background: 'rgba(5,5,8,0.98)', borderBottomColor: C.glassBorder }}>
          {['home', 'about', 'courses', 'why-us', 'testimonials', 'pricing', 'contact'].map((id) => (
            <li key={id}><button onClick={() => scrollToSection(id)} className="font-medium text-lg" style={{ color: C.white }}>{id === 'why-us' ? 'Why Us' : id.charAt(0).toUpperCase() + id.slice(1)}</button></li>
          ))}
          <li><a href={`tel:${PHONE_LINK}`} className="flex items-center gap-2 font-semibold" style={{ color: C.neon }}><Phone className="w-4 h-4" />{PHONE_NUMBER}</a></li>
        </ul>
      </nav>

      {/* ═══ HERO ═══ */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 scanlines">
        <div className="absolute inset-0 z-[-2] bg-cover bg-center opacity-20" style={{ backgroundImage: `url('${resolveImageUrl(s('image_hero_bg'))}')` }} />
        <div className="absolute inset-0 z-[-1]" style={{ background: `linear-gradient(135deg, rgba(5,5,8,0.95) 0%, rgba(5,5,8,0.8) 50%, rgba(0,180,255,0.08) 100%)` }} />
        <div ref={particlesRef} className="absolute inset-0 z-[-1] overflow-hidden" />
        <div ref={matrixRef} className="absolute inset-0 z-[-1] overflow-hidden" />

        {/* Arabic calligraphy with neon glow */}
        <div className="absolute top-[10%] right-[5%] text-[15rem] leading-none opacity-[0.04] pointer-events-none z-0 hidden md:block"
          style={{ fontFamily: 'var(--font-arabic), Amiri, serif', color: C.neon, transform: 'rotate(15deg)', textShadow: `0 0 60px ${C.neon}` }}>قرآن</div>
        <div className="absolute bottom-[10%] left-[5%] text-[15rem] leading-none opacity-[0.04] pointer-events-none z-0 hidden md:block"
          style={{ fontFamily: 'var(--font-arabic), Amiri, serif', color: C.neonGlow, transform: 'rotate(-15deg)', textShadow: `0 0 60px ${C.neonGlow}` }}>الله</div>

        {/* 3D Wireframe Cube */}
        <div className="absolute top-[15%] left-[8%] hidden md:block opacity-30">
          <WireframeCube />
        </div>
        <div className="absolute bottom-[20%] right-[8%] hidden md:block opacity-20">
          <WireframeCube />
        </div>

        <div className="text-center max-w-[900px] px-5 py-10 z-[1]">
          <div className="inline-block px-6 py-2 border rounded-full text-sm mb-8 backdrop-blur-[10px]"
            style={{ background: C.neonGlass, borderColor: C.neonBorder, color: C.neon, animation: 'fadeInDown 1s ease' }}>
            <Star className="w-4 h-4 inline mr-1" style={{ color: C.neonGlow }} /> {s('hero_badge')}
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-5 leading-tight glitch"
            data-text={`${s('hero_title')} ${s('hero_highlight')}`}
            style={{ fontFamily: 'var(--font-heading), Playfair Display, serif', color: C.white, animation: 'fadeInUp 1s ease 0.2s both' }}>
            {s('hero_title')} <span className="gradient-text">{s('hero_highlight')}</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl mb-8 sm:mb-10 max-w-[700px] mx-auto"
            style={{ color: C.grey, animation: 'fadeInUp 1s ease 0.4s both' }}>
            {s('hero_subtitle')}
          </p>
          <a href={`tel:${PHONE_LINK}`}
            className="inline-flex items-center gap-3 text-lg sm:text-xl md:text-2xl font-bold mb-8 px-5 py-2.5 sm:px-8 sm:py-3 border-2 rounded-2xl backdrop-blur-[10px] hover:scale-105 transition-all duration-300"
            style={{ color: C.neon, background: C.neonGlass, borderColor: C.neon, animation: 'fadeInUp 1s ease 0.6s both' }}>
            <Phone className="w-6 h-6" />{PHONE_NUMBER}
          </a>
          <div className="flex gap-5 justify-center flex-wrap" style={{ animation: 'fadeInUp 1s ease 0.8s both' }}>
            <button onClick={() => scrollToSection('pricing')} className="btn btn-primary px-6 py-3 text-base sm:px-10 sm:py-4 sm:text-lg">
              <GraduationCap className="w-5 h-5" />Start Free Trial
            </button>
            <a href={WHATSAPP_BASE} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp px-6 py-3 text-base sm:px-10 sm:py-4 sm:text-lg">
              <WhatsAppIcon className="w-5 h-5" />Call Taha Now
            </a>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2" style={{ animation: 'bounce-scroll 2s infinite' }}>
          <button onClick={() => scrollToSection('about')}><ChevronDown className="w-6 h-6" style={{ color: `${C.neon}B3` }} /></button>
        </div>
      </section>

      <NeonDivider />

      {/* ═══ ABOUT ═══ */}
      <section id="about" className="section-padding" style={{ background: 'transparent' }}>
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 items-center">
            <div className="relative fade-in">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl group">
                <div className="absolute inset-0 z-[1]" style={{ background: `linear-gradient(135deg, ${C.neon}22, ${C.neonGlow}11)` }} />
                <img src={resolveImageUrl(s('image_tutor'))} alt="Hafiz Taha - Quran Tutor"
                  className="w-full h-[300px] sm:h-[350px] md:h-[500px] object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              </div>
              <div className="absolute -bottom-5 right-0 sm:right-[-20px] text-white px-4 py-3 sm:px-7 sm:py-6 rounded-2xl text-center shadow-xl z-[2]"
                style={{ background: `linear-gradient(135deg, ${C.neon}, ${C.neonDark})` }}>
                <span className="text-3xl md:text-4xl font-bold block">{s('about_experience_years')}</span>
                <span className="text-xs md:text-sm opacity-90">{s('about_experience_label')}</span>
              </div>
            </div>
            <div className="slide-left">
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border text-sm mb-5"
                style={{ background: C.neonGlass, borderColor: C.neonBorder, color: C.neon }}>
                <Medal className="w-4 h-4" />{s('about_badge')}
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6"
                style={{ fontFamily: 'var(--font-heading), Playfair Display, serif', color: C.white }}>
                {s('about_heading')} <span className="gradient-text">{s('about_name')}</span>
              </h2>
              <p className="text-base sm:text-lg leading-relaxed mb-5" style={{ color: `${C.white}E6` }}>
                {s('about_para1')}
              </p>
              <p className="text-base sm:text-lg leading-relaxed mb-5" style={{ color: `${C.white}E6` }}>
                {s('about_para2')}
              </p>
              <p className="text-base sm:text-lg leading-relaxed mb-5" style={{ color: `${C.white}E6` }}>
                {s('about_para3')}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                {[s('about_check1'), s('about_check2'), s('about_check3'), s('about_check4')].map((f) => (
                  <div key={f} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 flex-shrink-0" style={{ color: C.neon }} /><span>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <NeonDivider />

      {/* ═══ COURSES ═══ */}
      <section id="courses" className="section-padding" style={{ background: 'transparent' }}>
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="section-header fade-in">
            <h2 className="section-title gradient-text">{s('courses_title')}</h2>
            <p className="section-subtitle" style={{ color: C.grey }}>{s('courses_subtitle')}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
            {courses.map((course, idx) => {
              const Icon = course.icon;
              return (
                <div key={course.title} className="fade-in card-3d card-shine border rounded-2xl px-5 py-7 sm:px-7 sm:py-9 text-center backdrop-blur-[10px] relative overflow-hidden group hover:-translate-y-2.5 hover:shadow-2xl transition-all duration-500"
                  style={{ background: C.glassBg, borderColor: C.glassBorder, transitionDelay: `${idx * 0.1}s` }}>
                  <div className="card-3d-inner">
                    <div className="absolute top-0 left-0 right-0 h-1 scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
                      style={{ background: `linear-gradient(90deg, ${C.neon}, ${C.neonGlow})` }} />
                    <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-6 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-[5deg] transition-transform duration-500"
                      style={{ background: `linear-gradient(135deg, ${C.neon}, ${C.neonDark})`, boxShadow: `0 8px 25px rgba(0,180,255,0.3)` }}>
                      <Icon className="w-7 h-7 sm:w-9 sm:h-9 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-4" style={{ fontFamily: 'var(--font-heading), Playfair Display, serif', color: C.white }}>{course.title}</h3>
                    <p className="text-[0.95rem] leading-relaxed mb-6" style={{ color: C.grey }}>{course.description}</p>
                    <button onClick={() => showEnrollModal(course.title)} className="btn btn-primary px-7 py-2.5 text-sm">Enroll Now</button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <NeonDivider />

      {/* ═══ WHY US ═══ */}
      <section id="why-us" className="section-padding" style={{ background: 'transparent' }}>
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="section-header fade-in">
            <h2 className="section-title gradient-text">{s('whyus_title')}</h2>
            <p className="section-subtitle" style={{ color: C.grey }}>{s('whyus_subtitle')}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
            {features.map((f, idx) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="fade-in card-3d flex flex-col items-center text-center px-5 py-6 sm:px-7 sm:py-8 border rounded-2xl hover:-translate-y-1.5 hover:shadow-xl transition-all duration-500"
                  style={{ background: C.glassBg, borderColor: C.glassBorder, transitionDelay: `${idx * 0.1}s` }}>
                  <div className="card-3d-inner w-full flex flex-col items-center">
                    <div className="w-14 h-14 sm:w-[70px] sm:h-[70px] rounded-full flex items-center justify-center mb-5 shadow-lg"
                      style={{ background: `linear-gradient(135deg, ${C.neon}, ${C.neonDark})`, boxShadow: `0 8px 20px rgba(0,180,255,0.3)` }}>
                      <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                    </div>
                    <h4 className="text-lg font-bold mb-3" style={{ fontFamily: 'var(--font-heading), Playfair Display, serif', color: C.white }}>{f.title}</h4>
                    <p className="text-sm leading-relaxed" style={{ color: C.grey }}>{f.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <NeonDivider />

      {/* ═══ TESTIMONIALS ═══ */}
      <section id="testimonials" className="section-padding" style={{ background: 'transparent' }}>
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="section-header fade-in">
            <h2 className="section-title gradient-text">{s('testimonials_title')}</h2>
            <p className="section-subtitle" style={{ color: C.grey }}>{s('testimonials_subtitle')}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-8">
            {testimonials.map((t, idx) => (
              <div key={t.name} className="fade-in card-shine border rounded-2xl px-5 py-7 sm:px-8 sm:py-9 backdrop-blur-[10px] hover:-translate-y-1.5 hover:shadow-xl transition-all duration-500"
                style={{ background: C.glassBg, borderColor: C.glassBorder, transitionDelay: `${idx * 0.15}s` }}>
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`w-5 h-5 ${i < t.rating ? 'text-amber-400 fill-amber-400' : 'text-amber-400/30'}`} />
                  ))}
                </div>
                <p className="text-base leading-relaxed mb-6 italic" style={{ color: `${C.white}E6` }}>&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center text-xl font-bold"
                    style={{ background: `linear-gradient(135deg, ${C.neon}, ${C.neonDark})`, color: C.bg }}>{t.name[0]}</div>
                  <div>
                    <h4 className="font-semibold" style={{ color: C.white }}>{t.name}</h4>
                    <span className="text-sm" style={{ color: C.neon }}>{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <NeonDivider />

      {/* ═══ PRICING ═══ */}
      <section id="pricing" className="section-padding" style={{ background: 'transparent' }}>
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="section-header fade-in">
            <h2 className="section-title gradient-text">{s('pricing_title')}</h2>
            <p className="section-subtitle" style={{ color: C.grey }}>{s('pricing_subtitle')}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-[1100px] mx-auto">
            {pricingPlans.map((plan, idx) => {
              const planFeatures = Array.isArray(plan.features) ? plan.features : [];
              const isHighlighted = plan.highlighted;
              return (
                <div key={plan.id} className="fade-in card-shine border-2 rounded-3xl px-6 py-8 text-center backdrop-blur-[10px] relative hover:-translate-y-2 hover:shadow-2xl transition-all duration-500"
                  style={{ background: isHighlighted ? C.neonGlass : C.glassBg, borderColor: isHighlighted ? C.neonBorder : C.glassBorder, transitionDelay: `${idx * 0.1}s`, ...(isHighlighted ? { zIndex: 2 } : {}) }}>
                  {plan.badge && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-1.5 rounded-full text-xs font-bold"
                      style={{ background: `linear-gradient(90deg, ${C.neon}, ${C.neonGlow})`, color: C.bg }}>
                      {plan.badge}
                    </div>
                  )}
                  <h3 className={`text-lg font-bold mb-2 ${plan.badge ? 'mt-2' : ''}`}
                    style={{ fontFamily: 'var(--font-heading), Playfair Display, serif', color: C.white }}>{plan.name}</h3>
                  <div className="text-4xl font-bold mb-1" style={{ color: isHighlighted ? C.neonGlow : C.neon }}>
                    {plan.price}<span className="text-base font-normal" style={{ color: C.grey }}>{plan.period}</span>
                  </div>
                  <p className="text-sm mb-6" style={{ color: C.grey }}>{plan.description}</p>
                  <ul className="text-left mb-6 space-y-0">
                    {planFeatures.map((f: string) => (
                      <li key={f} className="py-2 flex items-center gap-2 border-b"
                        style={{ color: `${C.white}E6`, borderColor: isHighlighted ? C.neonBorder : C.glassBorder }}>
                        <CheckCircle className="w-4 h-4 flex-shrink-0" style={{ color: isHighlighted ? C.neonGlow : C.neon }} />{f}
                      </li>
                    ))}
                  </ul>
                  <a href={`${WHATSAPP_BASE}?text=I%20want%20to%20enroll%20in%20the%20${encodeURIComponent(plan.name)}%20plan`}
                    target="_blank" rel="noopener noreferrer"
                    className={`btn ${isHighlighted ? 'btn-primary' : plan.price === 'Free' ? 'btn-secondary' : 'btn-primary'} w-full justify-center`}>
                    <WhatsAppIcon className="w-5 h-5" />Book Now
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <NeonDivider />

      {/* ═══ CONTACT ═══ */}
      <section id="contact" className="section-padding" style={{ background: 'transparent' }}>
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 items-start">
            <div className="fade-in">
              <h2 className="text-3xl md:text-4xl font-bold mb-3"
                style={{ fontFamily: 'var(--font-heading), Playfair Display, serif', color: C.white }}>
                Contact Hafiz Taha Directly
              </h2>
              <p className="text-lg mb-8" style={{ color: C.neon }}>
                Have questions? Want to start your Quran learning journey? Reach out directly!
              </p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-5 mb-8">
                <Phone className="w-8 h-8" style={{ color: C.neon }} />
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3">
                  <span className="text-xl sm:text-2xl md:text-3xl font-bold"
                    style={{ fontFamily: 'var(--font-heading), Playfair Display, serif', color: C.neon }}>
                    {PHONE_NUMBER}
                  </span>
                  <button onClick={copyPhoneNumber}
                    className="border px-4 py-2 rounded-lg text-sm hover:text-white transition-all duration-200"
                    style={{ background: C.neonGlass, borderColor: C.neonBorder, color: C.white }}>
                    <Copy className="w-4 h-4 inline mr-1" />Copy
                  </button>
                </div>
              </div>
              <div className="flex flex-col gap-4 mb-8">
                <a href={`tel:${PHONE_LINK}`} className="btn btn-call justify-center py-4 px-8">
                  <Phone className="w-5 h-5" />Call Now
                </a>
                <a href={WHATSAPP_BASE} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp justify-center py-4 px-8">
                  <WhatsAppIcon className="w-5 h-5" />Message on WhatsApp
                </a>
              </div>
              <p className="text-[0.95rem] italic" style={{ color: C.grey }}>
                <Info className="w-4 h-4 inline mr-1" />Prefer talking? Call or WhatsApp me directly. Available 7 days a week!
              </p>
            </div>
            <div className="fade-in border rounded-3xl px-5 py-7 sm:px-8 sm:py-10 backdrop-blur-[10px]"
              style={{ background: C.glassBg, borderColor: C.glassBorder }}>
              {!formSubmitted ? (
                <>
                  <h3 className="text-2xl font-bold mb-6 text-center"
                    style={{ fontFamily: 'var(--font-heading), Playfair Display, serif', color: C.white }}>
                    Send a Message
                  </h3>
                  <form onSubmit={handleFormSubmit} className="space-y-5">
                    {[
                      { id: 'name', label: 'Your Name', type: 'text', placeholder: 'Enter your full name' },
                      { id: 'email', label: 'Email Address', type: 'email', placeholder: 'Enter your email' },
                    ].map((field) => (
                      <div key={field.id}>
                        <label htmlFor={field.id} className="block text-sm mb-2 font-medium" style={{ color: C.white }}>{field.label}</label>
                        <input type={field.type} id={field.id} required value={formData[field.id as keyof typeof formData]}
                          onChange={(e) => setFormData({ ...formData, [field.id]: e.target.value })} placeholder={field.placeholder}
                          className="w-full px-4 py-3.5 border rounded-lg focus:outline-none transition-all"
                          style={{ background: `${C.deep}CC`, borderColor: C.neonBorder, color: C.white }} />
                      </div>
                    ))}
                    <div>
                      <label htmlFor="message" className="block text-sm mb-2 font-medium" style={{ color: C.white }}>Your Message</label>
                      <textarea id="message" required rows={5} value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="How can I help you?"
                        className="w-full px-4 py-3.5 border rounded-lg focus:outline-none transition-all resize-vertical min-h-[120px]"
                        style={{ background: `${C.deep}CC`, borderColor: C.neonBorder, color: C.white }} />
                    </div>
                    <button type="submit" disabled={formSubmitting}
                      className="btn btn-primary w-full justify-center py-4 text-lg">
                      {formSubmitting
                        ? <span className="inline-block w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        : <><Send className="w-5 h-5" />Send Message</>}
                    </button>
                  </form>
                </>
              ) : (
                <div className="text-center py-10">
                  <div className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center"
                    style={{ background: `linear-gradient(135deg, ${C.neon}, ${C.neonDark})`, boxShadow: `0 8px 30px rgba(0,180,255,0.3)` }}>
                    <CheckCircle className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3"
                    style={{ fontFamily: 'var(--font-heading), Playfair Display, serif', color: C.white }}>
                    JazakAllah Khair!
                  </h3>
                  <p style={{ color: C.grey }}>Your message has been sent. We will get back to you soon, InshaAllah.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <NeonDivider />

      {/* ═══ FOOTER ═══ */}
      <footer className="relative z-[1] border-t" style={{ background: C.deep, borderColor: C.glassBorder }}>
        <div className="max-w-[1200px] mx-auto px-5 py-12 sm:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {/* Column 1: Quick Links */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center overflow-hidden"
                  style={{ background: `linear-gradient(135deg, ${C.neon}, ${C.neonDark})` }}>
                  {s('image_logo') && s('image_logo') !== '/logo.svg'
                    ? <img src={resolveImageUrl(s('image_logo'))} alt="Logo" className="w-full h-full object-cover" />
                    : <QuranIcon className="w-6 h-6 text-white" />}
                </div>
                <span className="text-xl font-bold" style={{ fontFamily: 'var(--font-heading), Playfair Display, serif', color: C.white }}>
                  Learn with <span className="gradient-text">Taha</span>
                </span>
              </div>
              <p className="text-sm leading-relaxed mb-6" style={{ color: C.grey }}>
                Personalized Quran education with certified Hafiz Taha. Learn Tajweed, Hifz, and more from the comfort of your home.
              </p>
              <h4 className="text-sm font-bold uppercase tracking-wider mb-4" style={{ color: C.neon }}>Quick Links</h4>
              <ul className="space-y-2">
                {['home', 'about', 'courses', 'why-us', 'testimonials', 'pricing', 'contact'].map((id) => (
                  <li key={id}>
                    <button onClick={() => scrollToSection(id)} className="text-sm transition-colors duration-200 hover:underline"
                      style={{ color: C.grey }}>
                      {id === 'why-us' ? 'Why Us' : id.charAt(0).toUpperCase() + id.slice(1)}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Courses */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider mb-4" style={{ color: C.neon }}>Courses</h4>
              <ul className="space-y-2">
                {courses.map((course) => (
                  <li key={course.title}>
                    <button onClick={() => showEnrollModal(course.title)} className="text-sm transition-colors duration-200 hover:underline"
                      style={{ color: C.grey }}>
                      {course.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Contact Info */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider mb-4" style={{ color: C.neon }}>Contact Info</h4>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 flex-shrink-0" style={{ color: C.neon }} />
                  <a href={`tel:${PHONE_LINK}`} className="text-sm transition-colors duration-200 hover:underline"
                    style={{ color: C.grey }}>{PHONE_NUMBER}</a>
                </li>
                <li className="flex items-center gap-3">
                  <MessageCircle className="w-4 h-4 flex-shrink-0" style={{ color: '#25D366' }} />
                  <a href={WHATSAPP_BASE} target="_blank" rel="noopener noreferrer" className="text-sm transition-colors duration-200 hover:underline"
                    style={{ color: C.grey }}>{PHONE_NUMBER}</a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 flex-shrink-0" style={{ color: C.neon }} />
                  <a href={`mailto:${s('contact_email')}`} className="text-sm transition-colors duration-200 hover:underline"
                    style={{ color: C.grey }}>{s('contact_email')}</a>
                </li>
                <li className="flex items-center gap-3">
                  <Globe className="w-4 h-4 flex-shrink-0" style={{ color: C.neon }} />
                  <span className="text-sm" style={{ color: C.grey }}>{s('contact_global_reach')}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        {/* Copyright bar */}
        <div className="border-t py-6 text-center" style={{ borderColor: C.glassBorder }}>
          <p className="text-sm" style={{ color: C.greyDark }}>
            © 2024 Learn with Taha. All rights reserved. | Made with ♥ for the Quran
          </p>
        </div>
      </footer>

      {/* ═══ ENROLL MODAL ═══ */}
      {enrollModalOpen && (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)' }}
          onClick={() => setEnrollModalOpen(false)}>
          <div className="relative w-full max-w-md rounded-3xl p-8 border"
            style={{ background: C.deep, borderColor: C.neonBorder, boxShadow: `0 0 40px rgba(0,180,255,0.15)` }}
            onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setEnrollModalOpen(false)}
              className="absolute top-4 right-4 transition-colors"
              style={{ color: C.grey }}>
              <X className="w-5 h-5" />
            </button>
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl mx-auto mb-5 flex items-center justify-center"
                style={{ background: `linear-gradient(135deg, ${C.neon}, ${C.neonDark})`, boxShadow: `0 8px 25px rgba(0,180,255,0.3)` }}>
                <QuranIcon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-2"
                style={{ fontFamily: 'var(--font-heading), Playfair Display, serif', color: C.white }}>
                Enroll in <span className="gradient-text">{enrollCourseName}</span>
              </h3>
              <p className="text-sm mb-6" style={{ color: C.grey }}>
                Start your journey today. Contact us on WhatsApp to enroll.
              </p>
              <div className="flex flex-col gap-3">
                <a href={`${WHATSAPP_BASE}?text=Assalamu%20Alaikum!%20I%20want%20to%20enroll%20in%20${encodeURIComponent(enrollCourseName)}`}
                  target="_blank" rel="noopener noreferrer"
                  className="btn btn-whatsapp justify-center py-3.5 w-full text-base">
                  <WhatsAppIcon className="w-5 h-5" />Enroll via WhatsApp
                </a>
                <a href={`tel:${PHONE_LINK}`}
                  className="btn btn-call justify-center py-3.5 w-full text-base">
                  <Phone className="w-5 h-5" />Call {PHONE_NUMBER}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ═══ FLOATING WHATSAPP BUTTON ═══ */}
      <a href={WHATSAPP_BASE} target="_blank" rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-[9999] w-14 h-14 rounded-full flex items-center justify-center shadow-2xl wa-float"
        style={{ background: '#25D366', boxShadow: '0 4px 20px rgba(37,211,102,0.4)' }}
        aria-label="Chat on WhatsApp">
        <WhatsAppIcon className="w-7 h-7 text-white" />
      </a>

      {/* ═══ TOAST ═══ */}
      <Toast message={toastMessage} show={toastShow} />
    </div>
  );
}
