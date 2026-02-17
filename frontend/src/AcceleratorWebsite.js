import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Rocket,
  Users,
  TrendingUp,
  Globe,
  Shield,
  Target,
  Star,
  ArrowRight,
  CheckCircle,
  Send,
  Zap,
  Menu,
  X,
  ChevronDown
} from 'lucide-react';

// ─── Navigation ────────────────────────────────────────────────────────────────
const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  const navItems = [
    { label: 'Programme', id: 'programme' },
    { label: 'Vorteile', id: 'vorteile' },
    { label: 'Bewerben', id: 'bewerbung' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Rocket className="w-5 h-5 text-white" />
          </div>
          <span className="text-white font-black text-xl tracking-tight">LaunchPad</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map(({ label, id }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="text-gray-400 hover:text-white transition-colors text-sm font-medium"
            >
              {label}
            </button>
          ))}
        </div>

        <button
          onClick={() => scrollTo('bewerbung')}
          className="hidden md:flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-full text-sm font-bold transition-all hover:shadow-lg hover:shadow-blue-500/25"
        >
          Jetzt bewerben <ArrowRight className="w-4 h-4" />
        </button>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-gray-300 hover:text-white transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black/95 border-b border-white/10 overflow-hidden"
          >
            <div className="px-6 py-4 space-y-3">
              {navItems.map(({ label, id }) => (
                <button
                  key={id}
                  onClick={() => scrollTo(id)}
                  className="block w-full text-left text-gray-300 hover:text-white py-2 text-sm font-medium"
                >
                  {label}
                </button>
              ))}
              <button
                onClick={() => scrollTo('bewerbung')}
                className="w-full bg-blue-600 text-white py-3 rounded-xl text-sm font-bold mt-2"
              >
                Jetzt bewerben
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// ─── Hero ───────────────────────────────────────────────────────────────────────
const Hero = () => {
  const scrollToApply = () =>
    document.getElementById('bewerbung')?.scrollIntoView({ behavior: 'smooth' });
  const scrollToPrograms = () =>
    document.getElementById('programme')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#050510]">
      {/* Animated gradient blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-700/20 rounded-full blur-[120px] animate-pulse" />
        <div
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-purple-700/20 rounded-full blur-[120px] animate-pulse"
          style={{ animationDelay: '1s' }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-indigo-700/15 rounded-full blur-[100px] animate-pulse"
          style={{ animationDelay: '0.5s' }}
        />
      </div>

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 text-center max-w-5xl mx-auto px-6 pt-20">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 rounded-full px-4 py-2 mb-8"
        >
          <Zap className="w-3.5 h-3.5 text-blue-400" />
          <span className="text-blue-300 text-sm font-medium">
            Deutschlands führender Startup Accelerator — Batch 2025 offen
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl sm:text-6xl md:text-7xl font-black text-white leading-[1.05] mb-6 tracking-tight"
        >
          Dein Startup.
          <br />
          <span className="gradient-animate">Unser Netzwerk.</span>
          <br />
          Gemeinsam skalieren.
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg sm:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          Wir investieren in außergewöhnliche Gründer mit bahnbrechenden Ideen. 3 Monate
          intensives Programm, bis zu €150.000 Kapital und ein Netzwerk aus 200+ Top-Mentoren.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button
            onClick={scrollToApply}
            className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-full font-bold text-base transition-all hover:scale-105 hover:shadow-xl hover:shadow-blue-500/25 flex items-center gap-2 justify-center"
          >
            Jetzt bewerben <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={scrollToPrograms}
            className="border border-white/20 text-white hover:bg-white/10 px-8 py-4 rounded-full font-bold text-base transition-all flex items-center gap-2 justify-center"
          >
            Programme entdecken <ChevronDown className="w-4 h-4" />
          </button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-16 flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8 }}
            className="text-gray-600"
          >
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// ─── Stats ──────────────────────────────────────────────────────────────────────
const Stats = () => {
  const stats = [
    { value: '150+', label: 'Geförderte Startups' },
    { value: '€50M+', label: 'Gesamtfinanzierung' },
    { value: '200+', label: 'Top Mentoren' },
    { value: '85%', label: 'Erfolgsrate' },
  ];

  return (
    <section className="py-16 bg-white/[0.03] border-y border-white/10">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="text-center"
          >
            <div className="text-4xl md:text-5xl font-black text-white mb-2">{stat.value}</div>
            <div className="text-gray-500 text-sm">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

// ─── Programme ──────────────────────────────────────────────────────────────────
const Programme = () => {
  const programs = [
    {
      name: 'Pre-Seed',
      subtitle: 'Für frühe Gründer',
      funding: 'bis €25.000',
      duration: '3 Monate',
      equity: '5–8 %',
      gradientFrom: 'from-blue-500',
      gradientTo: 'to-blue-700',
      borderColor: 'border-blue-500/20',
      featured: false,
      features: [
        'Persönliches Mentoring',
        'Co-Working Space inklusive',
        'Wöchentliche Workshops',
        'Pitch-Training',
        'Legal & Finance Support',
      ],
    },
    {
      name: 'Seed',
      subtitle: 'Für wachsende Startups',
      funding: 'bis €100.000',
      duration: '6 Monate',
      equity: '8–12 %',
      gradientFrom: 'from-purple-500',
      gradientTo: 'to-purple-700',
      borderColor: 'border-purple-500/40',
      featured: true,
      features: [
        'Alles aus Pre-Seed',
        'Markteinführungs-Support',
        'Investor Introductions',
        'Scaling Workshops',
        'PR & Marketing Budget',
        'Follow-on Investment Option',
      ],
    },
    {
      name: 'Growth',
      subtitle: 'Für skalierungsbereite Teams',
      funding: 'bis €500.000',
      duration: '12 Monate',
      equity: '10–15 %',
      gradientFrom: 'from-indigo-500',
      gradientTo: 'to-indigo-700',
      borderColor: 'border-indigo-500/20',
      featured: false,
      features: [
        'Alles aus Seed',
        'Series A Vorbereitung',
        'Corporate Partnerships',
        'International Expansion',
        'Executive Hiring Support',
        'Board Advisory Services',
      ],
    },
  ];

  return (
    <section id="programme" className="py-24 bg-[#050510]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">Unsere Programme</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Maßgeschneiderte Accelerator-Programme für jede Startup-Phase — vom ersten Prototyp
            bis zur Internationalisierung.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {programs.map((prog, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`relative rounded-2xl p-8 border ${prog.borderColor} ${
                prog.featured
                  ? 'bg-purple-950/30 shadow-2xl shadow-purple-500/10'
                  : 'bg-white/[0.03]'
              } card-hover`}
            >
              {prog.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-600 to-purple-500 text-white text-xs font-bold px-4 py-1 rounded-full shadow-lg shadow-purple-500/30">
                  Beliebtestes Programm
                </div>
              )}

              {/* Icon */}
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${prog.gradientFrom} ${prog.gradientTo} mb-6 flex items-center justify-center shadow-lg`}
              >
                <Rocket className="w-6 h-6 text-white" />
              </div>

              <h3 className="text-2xl font-black text-white mb-1">{prog.name}</h3>
              <p className="text-gray-500 text-sm mb-6">{prog.subtitle}</p>

              {/* Key metrics */}
              <div className="grid grid-cols-3 gap-2 mb-6">
                {[
                  { val: prog.funding, lbl: 'Kapital' },
                  { val: prog.duration, lbl: 'Dauer' },
                  { val: prog.equity, lbl: 'Equity' },
                ].map(({ val, lbl }) => (
                  <div key={lbl} className="bg-white/5 rounded-xl p-3 text-center">
                    <div className="text-white font-bold text-xs leading-snug">{val}</div>
                    <div className="text-gray-600 text-xs mt-0.5">{lbl}</div>
                  </div>
                ))}
              </div>

              {/* Features */}
              <ul className="space-y-2.5 mb-8">
                {prog.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-gray-300 text-sm">
                    <CheckCircle className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>

              <button
                onClick={() =>
                  document.getElementById('bewerbung')?.scrollIntoView({ behavior: 'smooth' })
                }
                className={`w-full py-3 rounded-xl font-bold text-sm transition-all ${
                  prog.featured
                    ? 'bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-500/20'
                    : 'border border-white/15 text-white hover:bg-white/10'
                }`}
              >
                Für {prog.name} bewerben
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── Vorteile ───────────────────────────────────────────────────────────────────
const Vorteile = () => {
  const benefits = [
    {
      icon: Users,
      title: '200+ Expert Mentoren',
      desc: 'Erfahrene Unternehmer, Investoren und Branchenexperten begleiten dich persönlich mit regelmäßigen 1:1-Sessions.',
    },
    {
      icon: TrendingUp,
      title: 'Schnelles Wachstum',
      desc: 'Strukturiertes Programm mit klaren Meilensteinen für maximale Traktion — bewährt durch über 150 erfolgreiche Startups.',
    },
    {
      icon: Globe,
      title: 'Globales Netzwerk',
      desc: 'Zugang zu über 500 Alumni, führenden VCs und strategischen Partnern in Europa, USA und Asien.',
    },
    {
      icon: Shield,
      title: 'Legal & Finance',
      desc: 'Professionelle Unterstützung bei Verträgen, Steuern und Finanzstruktur — damit du dich auf dein Produkt konzentrieren kannst.',
    },
    {
      icon: Target,
      title: 'Demo Day',
      desc: 'Präsentiere dein Startup beim exklusiven Demo Day vor top VCs und Angel-Investoren — live und online.',
    },
    {
      icon: Star,
      title: 'Follow-on Funding',
      desc: 'Über 70 % unserer Startups erhalten Follow-on Investments nach dem Programm — dank unseres aktiven Investor-Netzwerks.',
    },
  ];

  return (
    <section id="vorteile" className="py-24 bg-gradient-to-b from-[#050510] to-[#080818]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">Warum LaunchPad?</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Wir bieten mehr als nur Kapital — wir sind dein strategischer Partner auf dem Weg zum
            nachhaltigen Erfolg.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {benefits.map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-white/[0.04] border border-white/10 rounded-2xl p-6 card-hover"
            >
              <div className="w-11 h-11 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-center justify-center mb-4">
                <b.icon className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-white font-bold text-base mb-2">{b.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{b.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── Process ────────────────────────────────────────────────────────────────────
const Prozess = () => {
  const steps = [
    { num: '01', title: 'Online bewerben', desc: 'Fülle das Bewerbungsformular aus und beschreibe dein Startup und deine Vision.' },
    { num: '02', title: 'Erstgespräch', desc: 'Unser Team meldet sich für ein 30-minütiges Erstgespräch innerhalb von 5 Werktagen.' },
    { num: '03', title: 'Pitch & Due Diligence', desc: 'Überzeuge unser Investment Committee und absolviere die finale Due Diligence.' },
    { num: '04', title: 'Programm Start', desc: 'Willkommen im Team! Du startest das Programm mit einem Kick-off-Workshop.' },
  ];

  return (
    <section className="py-24 bg-[#080818]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">So läuft's ab</h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Von der Bewerbung bis zum Programmstart — transparent und unkompliziert.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="relative"
            >
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-6 left-full w-full h-px bg-gradient-to-r from-blue-500/40 to-transparent z-0" />
              )}
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-full bg-blue-600/20 border border-blue-500/40 flex items-center justify-center mb-4 font-black text-blue-400 text-sm">
                  {step.num}
                </div>
                <h3 className="text-white font-bold mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── Bewerbung / Apply Form ──────────────────────────────────────────────────────
const Bewerbung = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    website: '',
    program: '',
    stage: '',
    description: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (key) => (e) =>
    setFormData((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  const inputClass =
    'w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-all text-sm';

  const selectClass =
    'w-full bg-[#0d0d25] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-all text-sm appearance-none cursor-pointer';

  return (
    <section id="bewerbung" className="py-24 bg-[#050510]">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">Jetzt bewerben</h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Die Bewerbungsphase für Batch 2025 ist offen. Bewirb dich jetzt und starte deine Reise.
          </p>
        </motion.div>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-green-500/5 border border-green-500/20 rounded-2xl p-12 text-center"
          >
            <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
            <h3 className="text-2xl font-black text-white mb-2">Bewerbung eingereicht!</h3>
            <p className="text-gray-400 max-w-sm mx-auto">
              Wir melden uns innerhalb von 5 Werktagen bei dir. Danke für dein Vertrauen —
              wir freuen uns auf dich!
            </p>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="bg-white/[0.03] border border-white/10 rounded-2xl p-8 space-y-6"
          >
            {/* Row 1: Name & Email */}
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  Vollständiger Name *
                </label>
                <input
                  type="text"
                  placeholder="Max Mustermann"
                  required
                  value={formData.name}
                  onChange={handleChange('name')}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  E-Mail Adresse *
                </label>
                <input
                  type="email"
                  placeholder="max@mein-startup.de"
                  required
                  value={formData.email}
                  onChange={handleChange('email')}
                  className={inputClass}
                />
              </div>
            </div>

            {/* Row 2: Company & Website */}
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  Startup / Unternehmen *
                </label>
                <input
                  type="text"
                  placeholder="MeinStartup GmbH"
                  required
                  value={formData.company}
                  onChange={handleChange('company')}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  Website (optional)
                </label>
                <input
                  type="url"
                  placeholder="https://mein-startup.de"
                  value={formData.website}
                  onChange={handleChange('website')}
                  className={inputClass}
                />
              </div>
            </div>

            {/* Row 3: Program & Stage */}
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  Gewünschtes Programm *
                </label>
                <select
                  required
                  value={formData.program}
                  onChange={handleChange('program')}
                  className={selectClass}
                >
                  <option value="">Programm wählen…</option>
                  <option value="pre-seed">Pre-Seed (bis €25.000)</option>
                  <option value="seed">Seed (bis €100.000)</option>
                  <option value="growth">Growth (bis €500.000)</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  Aktuelle Phase *
                </label>
                <select
                  required
                  value={formData.stage}
                  onChange={handleChange('stage')}
                  className={selectClass}
                >
                  <option value="">Phase wählen…</option>
                  <option value="idea">Idee / Konzept</option>
                  <option value="mvp">MVP vorhanden</option>
                  <option value="revenue">Erste Umsätze</option>
                  <option value="scaling">Skalierungsphase</option>
                </select>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-gray-300 text-sm font-medium mb-2">
                Beschreibe dein Startup *
              </label>
              <textarea
                required
                placeholder="Was macht dein Startup? Welches Problem löst ihr? Was ist eure Vision und euer Wettbewerbsvorteil?"
                rows={5}
                value={formData.description}
                onChange={handleChange('description')}
                className={`${inputClass} resize-none`}
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-70 text-white py-4 rounded-xl font-bold text-base transition-all hover:scale-[1.01] hover:shadow-lg hover:shadow-blue-500/20 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Wird gesendet…
                </>
              ) : (
                <>
                  Bewerbung absenden <Send className="w-4 h-4" />
                </>
              )}
            </button>

            <p className="text-gray-600 text-xs text-center">
              Wir behandeln alle Angaben vertraulich. Mit dem Absenden stimmst du unserer
              Datenschutzerklärung zu.
            </p>
          </motion.form>
        )}
      </div>
    </section>
  );
};

// ─── Footer ─────────────────────────────────────────────────────────────────────
const FooterSection = () => (
  <footer className="bg-black border-t border-white/10 py-12">
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Rocket className="w-4 h-4 text-white" />
          </div>
          <span className="text-white font-black text-lg">LaunchPad</span>
        </div>

        <div className="flex gap-6 text-gray-500 text-sm">
          {['Datenschutz', 'Impressum', 'Kontakt', 'FAQ'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="hover:text-gray-300 transition-colors"
            >
              {item}
            </a>
          ))}
        </div>

        <div className="text-gray-700 text-sm">© 2025 LaunchPad Accelerator GmbH</div>
      </div>
    </div>
  </footer>
);

// ─── Main Export ────────────────────────────────────────────────────────────────
const AcceleratorWebsite = () => (
  <div className="bg-[#050510] min-h-screen">
    <NavBar />
    <main className="pt-16">
      <Hero />
      <Stats />
      <Programme />
      <Vorteile />
      <Prozess />
      <Bewerbung />
    </main>
    <FooterSection />
  </div>
);

export default AcceleratorWebsite;
