'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  LayoutDashboard, Settings, BookOpen, Star, MessageSquare, DollarSign,
  LogOut, Plus, Pencil, Trash2, Check, X, Menu, Mail, Save, Loader2,
  Clock, Users, UserCheck, Award, Brain, Mic, Languages, Zap, Shield,
  Heart, Globe, ChevronRight, Eye, EyeOff, Image as ImageIcon, Upload, RotateCcw
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { apiFetch, apiUrl, apiUploadUrl } from '@/lib/api';

/* ─── Color tokens ─── */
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
  border: 'rgba(0, 180, 255, 0.10)',
  danger: '#FF3B5C',
};

const iconMap: Record<string, React.ComponentType<{className?: string}>> = {
  BookOpen, Mic, Brain, Languages, Clock, Users, UserCheck, Award, Globe, Zap, Shield, Heart,
};

function resolveImageUrl(path: string): string {
  if (!path) return '';
  if (path.startsWith('/uploads/')) return apiUrl(path);
  return path;
}

type Section = 'dashboard' | 'settings' | 'images' | 'courses' | 'features' | 'testimonials' | 'pricing' | 'messages';

interface SiteSetting { id: string; key: string; value: string }
interface Course { id: string; title: string; description: string; icon: string; order: number }
interface Feature { id: string; title: string; description: string; icon: string; order: number }
interface Testimonial { id: string; text: string; name: string; role: string; rating: number; order: number }
interface PricingPlan { id: string; name: string; price: string; period: string; description: string; features: string; highlighted: boolean; badge: string | null; order: number }
interface ContactMessage { id: string; name: string; email: string; message: string; read: boolean; createdAt: string }

/* ─── Toast ─── */
function Toast({ message, show, type }: { message: string; show: boolean; type: 'success' | 'error' }) {
  return (
    <div className={`fixed bottom-4 right-4 left-4 sm:left-auto sm:bottom-6 sm:right-6 z-[9999] px-4 sm:px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 text-sm sm:text-base transition-all duration-500 ${show ? 'translate-x-0 opacity-100' : 'translate-x-[150%] opacity-0'}`}
      style={{ background: type === 'success' ? C.neonDark : C.danger, color: '#fff' }}>
      {type === 'success' ? <Check className="w-5 h-5" /> : <X className="w-5 h-5" />}
      <span className="font-medium">{message}</span>
    </div>
  );
}

/* ─── Confirm Dialog ─── */
function ConfirmDialog({ open, message, onConfirm, onCancel }: { open: boolean; message: string; onConfirm: () => void; onCancel: () => void }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[9998] flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.7)' }}>
      <div className="rounded-2xl p-8 max-w-md w-full mx-4" style={{ background: C.deep, border: `1px solid ${C.border}` }}>
        <p className="text-lg mb-6" style={{ color: C.white }}>{message}</p>
        <div className="flex gap-3 justify-end">
          <Button variant="outline" onClick={onCancel} style={{ borderColor: C.border, color: C.white }}>Cancel</Button>
          <Button onClick={onConfirm} style={{ background: C.danger, color: '#fff' }}>Delete</Button>
        </div>
      </div>
    </div>
  );
}

export default function AdminPanel() {
  const [isAuth, setIsAuth] = useState(false);
  const [loading, setLoading] = useState(true);
  const [section, setSection] = useState<Section>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  // Data states
  const [settings, setSettings] = useState<SiteSetting[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [features, setFeatures] = useState<Feature[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [pricingPlans, setPricingPlans] = useState<PricingPlan[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);

  // Image upload states
  const [imageUploading, setImageUploading] = useState<Record<string, boolean>>({});
  const [imageSettings, setImageSettings] = useState<Record<string, string>>({
    image_logo: '/logo.svg',
    image_tutor: '/images/tutor.png',
    image_hero_bg: '/images/hero-bg.png',
    image_video_thumb: '/images/video-thumb.png',
  });

  // Edit states
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [editingFeature, setEditingFeature] = useState<Feature | null>(null);
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null);
  const [editingPlan, setEditingPlan] = useState<PricingPlan | null>(null);
  const [showAddCourse, setShowAddCourse] = useState(false);
  const [showAddFeature, setShowAddFeature] = useState(false);
  const [showAddTestimonial, setShowAddTestimonial] = useState(false);
  const [showAddPlan, setShowAddPlan] = useState(false);

  // Toast
  const [toast, setToast] = useState({ message: '', show: false, type: 'success' as 'success' | 'error' });
  const showToast = useCallback((message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, show: true, type });
    setTimeout(() => setToast(t => ({ ...t, show: false })), 3000);
  }, []);

  // Confirm dialog
  const [confirm, setConfirm] = useState<{ open: boolean; message: string; action: () => void }>({ open: false, message: '', action: () => {} });

  // Saving state
  const [saving, setSaving] = useState(false);

  /* ─── Auth check (no database needed) ─── */
  useEffect(() => {
    apiFetch('/api/admin/check-auth', { credentials: 'include' }).then(r => {
      setIsAuth(r.ok);
      setLoading(false);
    }).catch(() => { setLoading(false); });
  }, []);

  /* ─── Data loaders ─── */
  const loadSettings = useCallback(() => {
    apiFetch('/api/admin/settings', { credentials: 'include' }).then(r => r.json()).then(setSettings).catch(() => {});
  }, []);
  const loadCourses = useCallback(() => {
    apiFetch('/api/admin/courses', { credentials: 'include' }).then(r => r.json()).then(setCourses).catch(() => {});
  }, []);
  const loadFeatures = useCallback(() => {
    apiFetch('/api/admin/features', { credentials: 'include' }).then(r => r.json()).then(setFeatures).catch(() => {});
  }, []);
  const loadTestimonials = useCallback(() => {
    apiFetch('/api/admin/testimonials', { credentials: 'include' }).then(r => r.json()).then(setTestimonials).catch(() => {});
  }, []);
  const loadPricing = useCallback(() => {
    apiFetch('/api/admin/pricing', { credentials: 'include' }).then(r => r.json()).then(setPricingPlans).catch(() => {});
  }, []);
  const loadMessages = useCallback(() => {
    apiFetch('/api/admin/messages', { credentials: 'include' }).then(r => r.json()).then(setMessages).catch(() => {});
  }, []);

  /* ─── Image loaders ─── */
  const loadImages = useCallback(() => {
    apiFetch('/api/admin/images', { credentials: 'include' }).then(r => r.json()).then((data: {key: string; value: string}[]) => {
      const obj: Record<string, string> = {
        image_logo: '/logo.svg',
        image_tutor: '/images/tutor.png',
        image_hero_bg: '/images/hero-bg.png',
        image_video_thumb: '/images/video-thumb.png',
      };
      data.forEach((s) => { obj[s.key] = s.value; });
      setImageSettings(obj);
    }).catch(() => {});
  }, []);

  const handleImageUpload = async (key: string, file: File) => {
    setImageUploading(prev => ({ ...prev, [key]: true }));
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('key', key);
      const res = await apiFetch('/api/admin/images', {
        method: 'POST',
        body: formData,
        credentials: 'include',
      });
      const data = await res.json();
      if (res.ok) {
        setImageSettings(prev => ({ ...prev, [key]: data.url }));
        showToast('Image uploaded!');
      } else {
        showToast(data.error || 'Upload failed', 'error');
      }
    } catch { showToast('Upload failed', 'error'); }
    finally { setImageUploading(prev => ({ ...prev, [key]: false })); }
  };

  const handleImageReset = async (key: string) => {
    try {
      const res = await apiFetch('/api/admin/images', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key }),
        credentials: 'include',
      });
      if (res.ok) {
        const defaults: Record<string, string> = {
          image_logo: '/logo.svg',
          image_tutor: '/images/tutor.png',
          image_hero_bg: '/images/hero-bg.png',
          image_video_thumb: '/images/video-thumb.png',
        };
        setImageSettings(prev => ({ ...prev, [key]: defaults[key] || '' }));
        showToast('Image reset to default!');
      } else { showToast('Reset failed', 'error'); }
    } catch { showToast('Reset failed', 'error'); }
  };

  useEffect(() => {
    if (!isAuth) return;
    loadSettings(); loadCourses(); loadFeatures(); loadTestimonials(); loadPricing(); loadMessages(); loadImages();
  }, [isAuth, loadSettings, loadCourses, loadFeatures, loadTestimonials, loadPricing, loadMessages, loadImages]);

  /* ─── Login ─── */
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError('');
    try {
      const res = await apiFetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginForm),
        credentials: 'include',
      });
      const data = await res.json();
      if (res.ok) { setIsAuth(true); }
      else { setLoginError(data.error || 'Login failed'); }
    } catch { setLoginError('Connection error'); }
    finally { setLoginLoading(false); }
  };

  const logout = () => {
    document.cookie = 'admin_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    setIsAuth(false);
  };

  /* ─── Settings save ─── */
  const saveSettings = async () => {
    setSaving(true);
    try {
      const res = await apiFetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings.map(s => ({ key: s.key, value: s.value }))),
        credentials: 'include',
      });
      if (res.ok) showToast('Settings saved!');
      else showToast('Failed to save', 'error');
    } catch { showToast('Failed to save', 'error'); }
    finally { setSaving(false); }
  };

  /* ─── CRUD helpers ─── */
  const crudCreate = async (endpoint: string, data: Record<string, unknown>) => {
    const res = await apiFetch(`/api/admin/${endpoint}`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data), credentials: 'include',
    });
    if (!res.ok) throw new Error('Failed');
    return res.json();
  };
  const crudUpdate = async (endpoint: string, data: Record<string, unknown>) => {
    const res = await apiFetch(`/api/admin/${endpoint}`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data), credentials: 'include',
    });
    if (!res.ok) throw new Error('Failed');
    return res.json();
  };
  const crudDelete = async (endpoint: string, id: string) => {
    const res = await apiFetch(`/api/admin/${endpoint}`, {
      method: 'DELETE', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }), credentials: 'include',
    });
    if (!res.ok) throw new Error('Failed');
  };

  const updateSetting = (key: string, value: string) => {
    setSettings(prev => prev.map(s => s.key === key ? { ...s, value } : s));
  };

  /* ─── Loading screen ─── */
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: C.bg }}>
        <Loader2 className="w-10 h-10 animate-spin" style={{ color: C.neon }} />
      </div>
    );
  }

  /* ─── LOGIN SCREEN ─── */
  if (!isAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4" style={{ background: C.bg }}>
        <Toast message={toast.message} show={toast.show} type={toast.type} />
        <div className="w-full max-w-md rounded-2xl p-8" style={{ background: C.deep, border: `1px solid ${C.border}` }}>
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-xl mx-auto mb-4 flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${C.neon}, ${C.neonDark})` }}>
              <BookOpen className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold" style={{ color: C.white }}>Admin Panel</h1>
            <p className="text-sm mt-1" style={{ color: C.grey }}>Learn with Taha</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <Label style={{ color: C.white }}>Username</Label>
              <Input value={loginForm.username} onChange={e => setLoginForm({ ...loginForm, username: e.target.value })}
                style={{ background: C.surface, borderColor: C.border, color: C.white, fontSize: '16px' }} className="mt-1.5" placeholder="Enter username" />
            </div>
            <div>
              <Label style={{ color: C.white }}>Password</Label>
              <Input type="password" value={loginForm.password} onChange={e => setLoginForm({ ...loginForm, password: e.target.value })}
                style={{ background: C.surface, borderColor: C.border, color: C.white, fontSize: '16px' }} className="mt-1.5" placeholder="Enter password" />
            </div>
            {loginError && <p className="text-sm text-center" style={{ color: C.danger }}>{loginError}</p>}
            <Button type="submit" disabled={loginLoading} className="w-full py-3 text-base font-semibold" style={{ background: `linear-gradient(135deg, ${C.neon}, ${C.neonDark})`, color: '#fff' }}>
              {loginLoading ? <Loader2 className="w-5 h-5 animate-spin mx-auto" /> : 'Login'}
            </Button>
          </form>
        </div>
      </div>
    );
  }

  /* ─── DASHBOARD ─── */
  const navItems: { id: Section; label: string; icon: React.ComponentType<{className?: string}> }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'settings', label: 'Site Settings', icon: Settings },
    { id: 'images', label: 'Images & Logo', icon: ImageIcon },
    { id: 'courses', label: 'Courses', icon: BookOpen },
    { id: 'features', label: 'Features', icon: Zap },
    { id: 'testimonials', label: 'Testimonials', icon: Star },
    { id: 'pricing', label: 'Pricing Plans', icon: DollarSign },
    { id: 'messages', label: 'Messages', icon: Mail },
  ];

  const unreadCount = messages.filter(m => !m.read).length;

  const inputStyle = { background: C.surface, borderColor: C.border, color: C.white, fontSize: '16px' };
  const cardStyle = { background: C.deep, border: `1px solid ${C.border}` };

  return (
    <div className="min-h-screen flex" style={{ background: C.bg, color: C.white }}>
      <Toast message={toast.message} show={toast.show} type={toast.type} />
      <ConfirmDialog open={confirm.open} message={confirm.message} onConfirm={() => { confirm.action(); setConfirm({ open: false, message: '', action: () => {} }); }} onCancel={() => setConfirm({ open: false, message: '', action: () => {} })} />

      {/* Mobile sidebar overlay */}
      {sidebarOpen && <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Sidebar */}
      <aside className={`fixed lg:static z-50 top-0 left-0 h-full w-64 flex flex-col transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
        style={{ background: C.deep, borderRight: `1px solid ${C.border}` }}>
        <div className="p-4 sm:p-5 flex items-center justify-between" style={{ borderBottom: `1px solid ${C.border}` }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${C.neon}, ${C.neonDark})` }}>
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-sm" style={{ color: C.white }}>Learn with Taha</h2>
              <span className="text-xs" style={{ color: C.neon }}>Admin Panel</span>
            </div>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-1.5 rounded-lg hover:bg-white/10" style={{ color: C.grey }}>
            <X className="w-5 h-5" />
          </button>
        </div>
        <nav className="p-3 space-y-1 overflow-y-auto flex-1">
          {navItems.map(item => (
            <button key={item.id} onClick={() => { setSection(item.id); setSidebarOpen(false); }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200"
              style={{ background: section === item.id ? 'rgba(0,180,255,0.1)' : 'transparent', color: section === item.id ? C.neon : C.grey }}>
              <item.icon className="w-5 h-5" />
              {item.label}
              {item.id === 'messages' && unreadCount > 0 && (
                <Badge className="ml-auto" style={{ background: C.danger, color: '#fff' }}>{unreadCount}</Badge>
              )}
            </button>
          ))}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-4" style={{ borderTop: `1px solid ${C.border}` }}>
          <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors hover:bg-red-500/10" style={{ color: C.danger }}>
            <LogOut className="w-5 h-5" /> Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 min-h-screen">
        {/* Top bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4" style={{ background: C.deep, borderBottom: `1px solid ${C.border}` }}>
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg hover:bg-white/5">
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-base sm:text-lg font-semibold capitalize" style={{ color: C.white }}>{section === 'dashboard' ? 'Dashboard' : section === 'settings' ? 'Site Settings' : section === 'images' ? 'Images & Logo' : section === 'pricing' ? 'Pricing Plans' : section}</h1>
          </div>
          <div className="flex items-center gap-2 text-sm" style={{ color: C.grey }}>
            <span>Admin</span>
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold" style={{ background: C.neon, color: C.bg }}>A</div>
          </div>
        </header>

        <div className="p-4 sm:p-6 max-w-6xl">
          {/* ═══ DASHBOARD ═══ */}
          {section === 'dashboard' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Courses', value: courses.length, icon: BookOpen, color: C.neon },
                  { label: 'Testimonials', value: testimonials.length, icon: Star, color: C.neonGlow },
                  { label: 'Unread Messages', value: unreadCount, icon: Mail, color: C.danger },
                  { label: 'Pricing Plans', value: pricingPlans.length, icon: DollarSign, color: C.neon },
                ].map(stat => (
                  <Card key={stat.label} style={cardStyle}>
                    <CardContent className="p-4 sm:p-5 flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: `${stat.color}20` }}>
                        <stat.icon className="w-6 h-6" style={{ color: stat.color }} />
                      </div>
                      <div>
                        <div className="text-2xl font-bold">{stat.value}</div>
                        <div className="text-sm" style={{ color: C.grey }}>{stat.label}</div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <Card style={cardStyle}>
                <CardHeader><CardTitle style={{ color: C.white }}>Recent Messages</CardTitle></CardHeader>
                <CardContent>
                  {messages.length === 0 ? <p style={{ color: C.grey }}>No messages yet</p> : (
                    <div className="space-y-3">
                      {messages.slice(0, 5).map(msg => (
                        <div key={msg.id} className="flex items-start gap-3 p-3 rounded-lg" style={{ background: C.surface }}>
                          <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0" style={{ background: msg.read ? C.surfaceLt : C.neon, color: msg.read ? C.grey : C.bg }}>
                            {msg.name[0]}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-sm">{msg.name}</span>
                              <span className="text-xs" style={{ color: C.grey }}>{msg.email}</span>
                              {!msg.read && <Badge style={{ background: C.neon, color: C.bg, fontSize: '10px' }}>New</Badge>}
                            </div>
                            <p className="text-sm truncate" style={{ color: C.grey }}>{msg.message}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}

          {/* ═══ SETTINGS ═══ */}
          {section === 'settings' && (
            <div className="space-y-6">
              {(() => {
                const groups: Record<string, string[]> = {
                  'General': ['site_name', 'phone_number', 'phone_link'],
                  'Hero Section': ['hero_badge', 'hero_title', 'hero_highlight', 'hero_subtitle'],
                  'About Section': ['about_badge', 'about_heading', 'about_name', 'about_para1', 'about_para2', 'about_para3', 'about_experience_years', 'about_experience_label', 'about_check1', 'about_check2', 'about_check3', 'about_check4'],
                  'Video Section': ['video_title', 'video_subtitle'],
                  'Courses Section': ['courses_title', 'courses_subtitle'],
                  'Why Us Section': ['whyus_title', 'whyus_subtitle'],
                  'Testimonials Section': ['testimonials_title', 'testimonials_subtitle'],
                  'Pricing Section': ['pricing_title', 'pricing_subtitle'],
                  'Contact Info': ['contact_email', 'contact_global_reach'],
                };
                const helpers: Record<string, string> = {
                  contact_email: 'Email address shown in the footer Contact Info section. Clicking it opens the email client.',
                  contact_global_reach: 'Location/availability text shown in the footer (e.g. Online Worldwide, Remote - All Countries).',
                };
                return Object.entries(groups).map(([groupName, keys]) => (
                  <Card key={groupName} style={cardStyle}>
                    <CardHeader><CardTitle className="text-base" style={{ color: C.neon }}>{groupName}</CardTitle></CardHeader>
                    <CardContent className="space-y-4">
                      {keys.map(key => {
                        const setting = settings.find(s => s.key === key);
                        if (!setting) return null;
                        const isLong = setting.value.length > 80;
                        return (
                          <div key={key}>
                            <Label className="text-sm" style={{ color: C.grey }}>{key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</Label>
                            {helpers[key] && <p className="text-xs mt-0.5" style={{ color: C.greyDark }}>{helpers[key]}</p>}
                            {isLong ? (
                              <Textarea value={setting.value} onChange={e => updateSetting(key, e.target.value)} rows={3} className="mt-1" style={inputStyle} />
                            ) : (
                              <Input value={setting.value} onChange={e => updateSetting(key, e.target.value)} className="mt-1" style={inputStyle} />
                            )}
                          </div>
                        );
                      })}
                    </CardContent>
                  </Card>
                ));
              })()}
              <Button onClick={saveSettings} disabled={saving} className="w-full sm:w-auto px-8 py-3 text-base" style={{ background: `linear-gradient(135deg, ${C.neon}, ${C.neonDark})`, color: '#fff' }}>
                {saving ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : <Save className="w-5 h-5 mr-2" />}
                Save All Settings
              </Button>
            </div>
          )}

          {/* ═══ IMAGES ═══ */}
          {section === 'images' && (
            <div className="space-y-6">
              <p className="text-sm" style={{ color: C.grey }}>Upload images and logo for your website. Changes appear immediately after upload. Max 5MB per file (PNG, JPG, WEBP, SVG).</p>
              {[
                { key: 'image_logo', label: 'Website Logo', desc: 'Appears in the navbar and footer. Recommended: square SVG or PNG, at least 64x64px.' },
                { key: 'image_tutor', label: 'Tutor Photo', desc: 'Displayed in the About section. Recommended: portrait JPG/PNG, at least 600x800px.' },
                { key: 'image_hero_bg', label: 'Hero Background', desc: 'Background image for the hero section. Recommended: wide landscape, at least 1920x1080px.' },
                { key: 'image_video_thumb', label: 'Video Thumbnail', desc: 'Thumbnail for the video section. Recommended: 16:9 ratio, at least 1280x720px.' },
              ].map(img => (
                <Card key={img.key} style={cardStyle}>
                  <CardHeader><CardTitle className="text-base" style={{ color: C.neon }}>{img.label}</CardTitle></CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-xs" style={{ color: C.grey }}>{img.desc}</p>
                    <div className="flex flex-col sm:flex-row gap-4 items-start">
                      {/* Preview */}
                      <div className="w-full sm:w-40 h-32 sm:h-28 rounded-xl overflow-hidden border flex-shrink-0 flex items-center justify-center" style={{ background: C.surface, borderColor: C.border }}>
                        <img
                          src={imageSettings[img.key] || '/logo.svg'}
                          alt={img.label}
                          className="max-w-full max-h-full object-contain p-2"
                          onError={(e) => { (e.target as HTMLImageElement).src = '/logo.svg'; }}
                        />
                      </div>
                      <div className="flex-1 space-y-3 w-full">
                        <div className="text-xs font-mono px-3 py-2 rounded-lg break-all" style={{ background: C.surface, color: C.grey }}>
                          {imageSettings[img.key] || 'Not set'}
                        </div>
                        <div className="flex flex-col xs:flex-row gap-2">
                          <label className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium cursor-pointer transition-all duration-200 ${imageUploading[img.key] ? 'opacity-50 pointer-events-none' : 'hover:opacity-90'}`}
                            style={{ background: `linear-gradient(135deg, ${C.neon}, ${C.neonDark})`, color: '#fff' }}>
                            {imageUploading[img.key] ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                            {imageUploading[img.key] ? 'Uploading...' : 'Upload New'}
                            <input
                              type="file"
                              accept="image/png,image/jpeg,image/jpg,image/webp,image/svg+xml"
                              className="hidden"
                              onChange={e => {
                                const file = e.target.files?.[0];
                                if (file) handleImageUpload(img.key, file);
                                e.target.value = '';
                              }}
                              disabled={imageUploading[img.key]}
                            />
                          </label>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleImageReset(img.key)}
                            className="gap-2"
                            style={{ borderColor: C.border, color: C.grey }}
                          >
                            <RotateCcw className="w-4 h-4" /> Reset Default
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* ═══ COURSES ═══ */}
          {section === 'courses' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <h2 className="text-lg sm:text-xl font-bold" style={{ color: C.white }}>Courses ({courses.length})</h2>
                <Button onClick={() => setShowAddCourse(true)} style={{ background: C.neon, color: C.bg }}>
                  <Plus className="w-4 h-4 mr-1" /> Add Course
                </Button>
              </div>

              {showAddCourse && <CourseForm onSubmit={async (data) => { await crudCreate('courses', data); loadCourses(); setShowAddCourse(false); showToast('Course added!'); }} onCancel={() => setShowAddCourse(false)} style={inputStyle} />}

              {courses.map(course => (
                <div key={course.id}>
                  {editingCourse?.id === course.id ? (
                    <CourseForm initial={course} onSubmit={async (data) => { await crudUpdate('courses', { id: course.id, ...data }); loadCourses(); setEditingCourse(null); showToast('Course updated!'); }} onCancel={() => setEditingCourse(null)} style={inputStyle} />
                  ) : (
                    <Card style={cardStyle}>
                      <CardContent className="p-4 flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${C.neon}20` }}>
                          {iconMap[course.icon] ? (() => { const Icon = iconMap[course.icon]; return <Icon className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: C.neon }} />; })() : <BookOpen className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: C.neon }} />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold">{course.title}</h3>
                          <p className="text-sm truncate" style={{ color: C.grey }}>{course.description}</p>
                        </div>
                        <div className="flex gap-2 self-end sm:self-auto">
                          <Button size="sm" variant="outline" onClick={() => setEditingCourse(course)} style={{ borderColor: C.border, color: C.neon }}><Pencil className="w-4 h-4" /></Button>
                          <Button size="sm" variant="outline" onClick={() => setConfirm({ open: true, message: `Delete course "${course.title}"?`, action: async () => { await crudDelete('courses', course.id); loadCourses(); showToast('Course deleted!'); } })} style={{ borderColor: C.border, color: C.danger }}><Trash2 className="w-4 h-4" /></Button>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* ═══ FEATURES ═══ */}
          {section === 'features' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <h2 className="text-lg sm:text-xl font-bold">Features ({features.length})</h2>
                <Button onClick={() => setShowAddFeature(true)} style={{ background: C.neon, color: C.bg }}><Plus className="w-4 h-4 mr-1" /> Add Feature</Button>
              </div>
              {showAddFeature && <FeatureForm onSubmit={async (data) => { await crudCreate('features', data); loadFeatures(); setShowAddFeature(false); showToast('Feature added!'); }} onCancel={() => setShowAddFeature(false)} style={inputStyle} />}
              {features.map(f => (
                <div key={f.id}>
                  {editingFeature?.id === f.id ? (
                    <FeatureForm initial={f} onSubmit={async (data) => { await crudUpdate('features', { id: f.id, ...data }); loadFeatures(); setEditingFeature(null); showToast('Feature updated!'); }} onCancel={() => setEditingFeature(null)} style={inputStyle} />
                  ) : (
                    <Card style={cardStyle}>
                      <CardContent className="p-4 flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${C.neon}20` }}>
                          {iconMap[f.icon] ? (() => { const Icon = iconMap[f.icon]; return <Icon className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: C.neon }} />; })() : <Zap className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: C.neon }} />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold">{f.title}</h3>
                          <p className="text-sm truncate" style={{ color: C.grey }}>{f.description}</p>
                        </div>
                        <div className="flex gap-2 self-end sm:self-auto">
                          <Button size="sm" variant="outline" onClick={() => setEditingFeature(f)} style={{ borderColor: C.border, color: C.neon }}><Pencil className="w-4 h-4" /></Button>
                          <Button size="sm" variant="outline" onClick={() => setConfirm({ open: true, message: `Delete feature "${f.title}"?`, action: async () => { await crudDelete('features', f.id); loadFeatures(); showToast('Feature deleted!'); } })} style={{ borderColor: C.border, color: C.danger }}><Trash2 className="w-4 h-4" /></Button>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* ═══ TESTIMONIALS ═══ */}
          {section === 'testimonials' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <h2 className="text-lg sm:text-xl font-bold">Testimonials ({testimonials.length})</h2>
                <Button onClick={() => setShowAddTestimonial(true)} style={{ background: C.neon, color: C.bg }}><Plus className="w-4 h-4 mr-1" /> Add Testimonial</Button>
              </div>
              {showAddTestimonial && <TestimonialForm onSubmit={async (data) => { await crudCreate('testimonials', data); loadTestimonials(); setShowAddTestimonial(false); showToast('Testimonial added!'); }} onCancel={() => setShowAddTestimonial(false)} style={inputStyle} />}
              {testimonials.map(t => (
                <div key={t.id}>
                  {editingTestimonial?.id === t.id ? (
                    <TestimonialForm initial={t} onSubmit={async (data) => { await crudUpdate('testimonials', { id: t.id, ...data }); loadTestimonials(); setEditingTestimonial(null); showToast('Testimonial updated!'); }} onCancel={() => setEditingTestimonial(null)} style={inputStyle} />
                  ) : (
                    <Card style={cardStyle}>
                      <CardContent className="p-4">
                        <div className="flex flex-col sm:flex-row items-start justify-between gap-3">
                          <div className="flex-1 min-w-0">
                            <div className="flex gap-1 mb-2">
                              {Array.from({ length: 5 }).map((_, i) => <Star key={i} className={`w-4 h-4 ${i < t.rating ? 'text-amber-400 fill-amber-400' : 'text-amber-400/30'}`} />)}
                            </div>
                            <p className="text-sm italic mb-2 break-words" style={{ color: C.grey }}>&ldquo;{t.text}&rdquo;</p>
                            <div className="flex items-center gap-2">
                              <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0" style={{ background: `linear-gradient(135deg, ${C.neon}, ${C.neonGlow})`, color: C.bg }}>{t.name[0]}</div>
                              <div>
                                <span className="font-medium text-sm">{t.name}</span>
                                <span className="text-xs ml-2" style={{ color: C.neon }}>{t.role}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-2 flex-shrink-0 self-end sm:self-auto">
                            <Button size="sm" variant="outline" onClick={() => setEditingTestimonial(t)} style={{ borderColor: C.border, color: C.neon }}><Pencil className="w-4 h-4" /></Button>
                            <Button size="sm" variant="outline" onClick={() => setConfirm({ open: true, message: `Delete testimonial by "${t.name}"?`, action: async () => { await crudDelete('testimonials', t.id); loadTestimonials(); showToast('Testimonial deleted!'); } })} style={{ borderColor: C.border, color: C.danger }}><Trash2 className="w-4 h-4" /></Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* ═══ PRICING ═══ */}
          {section === 'pricing' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <h2 className="text-lg sm:text-xl font-bold">Pricing Plans ({pricingPlans.length})</h2>
                <Button onClick={() => setShowAddPlan(true)} style={{ background: C.neon, color: C.bg }}><Plus className="w-4 h-4 mr-1" /> Add Plan</Button>
              </div>
              {showAddPlan && <PricingForm onSubmit={async (data) => { await crudCreate('pricing', data); loadPricing(); setShowAddPlan(false); showToast('Plan added!'); }} onCancel={() => setShowAddPlan(false)} style={inputStyle} />}
              {pricingPlans.map(p => (
                <div key={p.id}>
                  {editingPlan?.id === p.id ? (
                    <PricingForm initial={p} onSubmit={async (data) => { await crudUpdate('pricing', { id: p.id, ...data }); loadPricing(); setEditingPlan(null); showToast('Plan updated!'); }} onCancel={() => setEditingPlan(null)} style={inputStyle} />
                  ) : (
                    <Card style={cardStyle}>
                      <CardContent className="p-4">
                        <div className="flex flex-col sm:flex-row items-start justify-between gap-3">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1 flex-wrap">
                              <h3 className="font-bold">{p.name}</h3>
                              {p.highlighted && <Badge style={{ background: C.neonGlow, color: C.bg }}>{p.badge || 'Featured'}</Badge>}
                            </div>
                            <div className="text-xl sm:text-2xl font-bold mb-1" style={{ color: C.neon }}>{p.price}<span className="text-sm font-normal" style={{ color: C.grey }}>{p.period}</span></div>
                            <p className="text-sm mb-2" style={{ color: C.grey }}>{p.description}</p>
                            <div className="flex flex-wrap gap-1">
                              {JSON.parse(p.features || '[]').map((f: string, i: number) => (
                                <Badge key={i} variant="outline" className="text-xs" style={{ borderColor: C.border, color: C.grey }}>{f}</Badge>
                              ))}
                            </div>
                          </div>
                          <div className="flex gap-2 flex-shrink-0 self-end sm:self-auto">
                            <Button size="sm" variant="outline" onClick={() => setEditingPlan(p)} style={{ borderColor: C.border, color: C.neon }}><Pencil className="w-4 h-4" /></Button>
                            <Button size="sm" variant="outline" onClick={() => setConfirm({ open: true, message: `Delete plan "${p.name}"?`, action: async () => { await crudDelete('pricing', p.id); loadPricing(); showToast('Plan deleted!'); } })} style={{ borderColor: C.border, color: C.danger }}><Trash2 className="w-4 h-4" /></Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* ═══ MESSAGES ═══ */}
          {section === 'messages' && (
            <div className="space-y-4">
              <h2 className="text-lg sm:text-xl font-bold">Contact Messages ({messages.length})</h2>
              {messages.length === 0 ? <p style={{ color: C.grey }}>No messages yet</p> : messages.map(msg => (
                <Card key={msg.id} style={{ ...cardStyle, opacity: msg.read ? 0.7 : 1 }}>
                  <CardContent className="p-4">
                    <div className="flex flex-col sm:flex-row items-start justify-between gap-3">
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0" style={{ background: msg.read ? C.surfaceLt : C.neon, color: msg.read ? C.grey : C.bg }}>
                          {msg.name[0]}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-semibold">{msg.name}</span>
                            <span className="text-sm" style={{ color: C.grey }}>{msg.email}</span>
                            {!msg.read && <Badge style={{ background: C.neon, color: C.bg, fontSize: '10px' }}>New</Badge>}
                          </div>
                          <p className="text-sm mt-1 break-words" style={{ color: C.white }}>{msg.message}</p>
                          <span className="text-xs" style={{ color: C.grey }}>{new Date(msg.createdAt).toLocaleString()}</span>
                        </div>
                      </div>
                      <div className="flex gap-2 flex-shrink-0 self-end sm:self-auto">
                        {!msg.read && (
                          <Button size="sm" variant="outline" onClick={async () => { await crudUpdate('messages', { id: msg.id, read: true }); loadMessages(); showToast('Marked as read'); }} style={{ borderColor: C.border, color: C.neon }}>
                            <Eye className="w-4 h-4" />
                          </Button>
                        )}
                        <Button size="sm" variant="outline" onClick={() => setConfirm({ open: true, message: `Delete message from "${msg.name}"?`, action: async () => { await crudDelete('messages', msg.id); loadMessages(); showToast('Message deleted!'); } })} style={{ borderColor: C.border, color: C.danger }}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

/* ─── FORM COMPONENTS ─── */

function CourseForm({ initial, onSubmit, onCancel, style }: {
  initial?: Course; onSubmit: (data: Record<string, unknown>) => Promise<void>; onCancel: () => void; style: Record<string, string>
}) {
  const [form, setForm] = useState({ title: initial?.title || '', description: initial?.description || '', icon: initial?.icon || 'BookOpen', order: initial?.order ?? 0 });
  const [saving, setSaving] = useState(false);
  const submit = async (e: React.FormEvent) => { e.preventDefault(); setSaving(true); await onSubmit(form); setSaving(false); };
  return (
    <Card style={{ background: '#0A0A10', border: '1px solid rgba(0, 180, 255, 0.2)' }}>
      <CardContent className="p-5">
        <form onSubmit={submit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><Label style={{ color: '#8888A0' }}>Title</Label><Input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required className="mt-1" style={style} /></div>
            <div><Label style={{ color: '#8888A0' }}>Icon</Label>
              <select value={form.icon} onChange={e => setForm({ ...form, icon: e.target.value })} className="mt-1 w-full rounded-md border px-3 py-2 text-sm" style={style}>
                {['BookOpen', 'Mic', 'Brain', 'Languages', 'Globe', 'Heart', 'Zap', 'Shield'].map(i => <option key={i} value={i}>{i}</option>)}
              </select>
            </div>
          </div>
          <div><Label style={{ color: '#8888A0' }}>Description</Label><Textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} required rows={2} className="mt-1" style={style} /></div>
          <div><Label style={{ color: '#8888A0' }}>Order</Label><Input type="number" value={form.order} onChange={e => setForm({ ...form, order: parseInt(e.target.value) || 0 })} className="mt-1" style={style} /></div>
          <div className="flex gap-3">
            <Button type="submit" disabled={saving} style={{ background: '#00B4FF', color: '#050508' }}>{saving ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Save'}</Button>
            <Button type="button" variant="outline" onClick={onCancel} style={{ borderColor: 'rgba(0, 180, 255, 0.10)', color: '#8888A0' }}>Cancel</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

function FeatureForm({ initial, onSubmit, onCancel, style }: {
  initial?: Feature; onSubmit: (data: Record<string, unknown>) => Promise<void>; onCancel: () => void; style: Record<string, string>
}) {
  const [form, setForm] = useState({ title: initial?.title || '', description: initial?.description || '', icon: initial?.icon || 'Clock', order: initial?.order ?? 0 });
  const [saving, setSaving] = useState(false);
  const submit = async (e: React.FormEvent) => { e.preventDefault(); setSaving(true); await onSubmit(form); setSaving(false); };
  return (
    <Card style={{ background: '#0A0A10', border: '1px solid rgba(0, 180, 255, 0.2)' }}>
      <CardContent className="p-5">
        <form onSubmit={submit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><Label style={{ color: '#8888A0' }}>Title</Label><Input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required className="mt-1" style={style} /></div>
            <div><Label style={{ color: '#8888A0' }}>Icon</Label>
              <select value={form.icon} onChange={e => setForm({ ...form, icon: e.target.value })} className="mt-1 w-full rounded-md border px-3 py-2 text-sm" style={style}>
                {['Clock', 'Users', 'UserCheck', 'Award', 'Globe', 'Zap', 'Shield', 'Heart'].map(i => <option key={i} value={i}>{i}</option>)}
              </select>
            </div>
          </div>
          <div><Label style={{ color: '#8888A0' }}>Description</Label><Textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} required rows={2} className="mt-1" style={style} /></div>
          <div><Label style={{ color: '#8888A0' }}>Order</Label><Input type="number" value={form.order} onChange={e => setForm({ ...form, order: parseInt(e.target.value) || 0 })} className="mt-1" style={style} /></div>
          <div className="flex gap-3">
            <Button type="submit" disabled={saving} style={{ background: '#00B4FF', color: '#050508' }}>{saving ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Save'}</Button>
            <Button type="button" variant="outline" onClick={onCancel} style={{ borderColor: 'rgba(0, 180, 255, 0.10)', color: '#8888A0' }}>Cancel</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

function TestimonialForm({ initial, onSubmit, onCancel, style }: {
  initial?: Testimonial; onSubmit: (data: Record<string, unknown>) => Promise<void>; onCancel: () => void; style: Record<string, string>
}) {
  const [form, setForm] = useState({ text: initial?.text || '', name: initial?.name || '', role: initial?.role || '', rating: initial?.rating ?? 5, order: initial?.order ?? 0 });
  const [saving, setSaving] = useState(false);
  const submit = async (e: React.FormEvent) => { e.preventDefault(); setSaving(true); await onSubmit(form); setSaving(false); };
  return (
    <Card style={{ background: '#0A0A10', border: '1px solid rgba(0, 180, 255, 0.2)' }}>
      <CardContent className="p-5">
        <form onSubmit={submit} className="space-y-4">
          <div><Label style={{ color: '#8888A0' }}>Testimonial Text</Label><Textarea value={form.text} onChange={e => setForm({ ...form, text: e.target.value })} required rows={3} className="mt-1" style={style} /></div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div><Label style={{ color: '#8888A0' }}>Name</Label><Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required className="mt-1" style={style} /></div>
            <div><Label style={{ color: '#8888A0' }}>Role</Label><Input value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} required className="mt-1" style={style} /></div>
            <div><Label style={{ color: '#8888A0' }}>Rating</Label>
              <select value={form.rating} onChange={e => setForm({ ...form, rating: parseInt(e.target.value) })} className="mt-1 w-full rounded-md border px-3 py-2 text-sm" style={style}>
                {[1,2,3,4,5].map(r => <option key={r} value={r}>{r} Star{r > 1 ? 's' : ''}</option>)}
              </select>
            </div>
          </div>
          <div><Label style={{ color: '#8888A0' }}>Order</Label><Input type="number" value={form.order} onChange={e => setForm({ ...form, order: parseInt(e.target.value) || 0 })} className="mt-1" style={style} /></div>
          <div className="flex gap-3">
            <Button type="submit" disabled={saving} style={{ background: '#00B4FF', color: '#050508' }}>{saving ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Save'}</Button>
            <Button type="button" variant="outline" onClick={onCancel} style={{ borderColor: 'rgba(0, 180, 255, 0.10)', color: '#8888A0' }}>Cancel</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

function PricingForm({ initial, onSubmit, onCancel, style }: {
  initial?: PricingPlan; onSubmit: (data: Record<string, unknown>) => Promise<void>; onCancel: () => void; style: Record<string, string>
}) {
  const [form, setForm] = useState({
    name: initial?.name || '', price: initial?.price || '', period: initial?.period || '',
    description: initial?.description || '', featuresText: JSON.parse(initial?.features || '[]').join('\n'),
    highlighted: initial?.highlighted ?? false, badge: initial?.badge || '', order: initial?.order ?? 0,
  });
  const [saving, setSaving] = useState(false);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true);
    const features = form.featuresText.split('\n').filter(f => f.trim());
    await onSubmit({ name: form.name, price: form.price, period: form.period, description: form.description, features: JSON.stringify(features), highlighted: form.highlighted, badge: form.badge || null, order: form.order });
    setSaving(false);
  };
  return (
    <Card style={{ background: '#0A0A10', border: '1px solid rgba(0, 180, 255, 0.2)' }}>
      <CardContent className="p-5">
        <form onSubmit={submit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><Label style={{ color: '#8888A0' }}>Plan Name</Label><Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required className="mt-1" style={style} /></div>
            <div><Label style={{ color: '#8888A0' }}>Price</Label><Input value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} required placeholder="$50" className="mt-1" style={style} /></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><Label style={{ color: '#8888A0' }}>Period</Label><Input value={form.period} onChange={e => setForm({ ...form, period: e.target.value })} required placeholder="/month" className="mt-1" style={style} /></div>
            <div><Label style={{ color: '#8888A0' }}>Description</Label><Input value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} required placeholder="4 classes per month" className="mt-1" style={style} /></div>
          </div>
          <div><Label style={{ color: '#8888A0' }}>Features (one per line)</Label><Textarea value={form.featuresText} onChange={e => setForm({ ...form, featuresText: e.target.value })} required rows={4} className="mt-1" style={style} placeholder="Feature 1&#10;Feature 2&#10;Feature 3" /></div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
            <div className="flex items-center gap-3">
              <Switch checked={form.highlighted} onCheckedChange={h => setForm({ ...form, highlighted: h })} />
              <Label style={{ color: '#8888A0' }}>Highlighted</Label>
            </div>
            <div><Label style={{ color: '#8888A0' }}>Badge Text</Label><Input value={form.badge} onChange={e => setForm({ ...form, badge: e.target.value })} placeholder="Most Popular" className="mt-1" style={style} /></div>
            <div><Label style={{ color: '#8888A0' }}>Order</Label><Input type="number" value={form.order} onChange={e => setForm({ ...form, order: parseInt(e.target.value) || 0 })} className="mt-1" style={style} /></div>
          </div>
          <div className="flex gap-3">
            <Button type="submit" disabled={saving} style={{ background: '#00B4FF', color: '#050508' }}>{saving ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Save'}</Button>
            <Button type="button" variant="outline" onClick={onCancel} style={{ borderColor: 'rgba(0, 180, 255, 0.10)', color: '#8888A0' }}>Cancel</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
