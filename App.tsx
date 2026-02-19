
import React, { useState, useEffect } from 'react';
import { PROJECTS, SKILLS } from './constants';
import InfiniteSkills from './components/InfiniteSkills';
import ProjectCard from './components/ProjectCard';
import personalImg from './personal.png';
import resumePdf from './resume.pdf';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['Skills', 'Projects', 'About', 'Contact'];

  return (
    <div className="min-h-screen bg-[#030712] text-slate-200 font-sans overflow-x-hidden">

      {/* ── Ambient BG blobs ── */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] sm:w-[700px] sm:h-[700px] rounded-full bg-blue-700/10 blur-[140px]" />
        <div className="absolute top-1/2 -right-40 sm:-right-60 w-[400px] h-[400px] sm:w-[600px] sm:h-[600px] rounded-full bg-violet-700/10 blur-[140px]" />
        <div className="absolute -bottom-40 left-1/3 w-[400px] h-[400px] sm:w-[500px] sm:h-[500px] rounded-full bg-blue-500/5 blur-[120px]" />
      </div>

      {/* ── Navbar ── */}
      <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? 'py-3 px-4 sm:px-6' : 'py-4 sm:py-5'}`}>
        <div className={`max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between rounded-2xl transition-all duration-500 ${scrolled ? 'bg-[#030712]/85 backdrop-blur-xl border border-white/5 shadow-2xl shadow-black/40 py-3' : ''}`}>
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-lg shadow-blue-500/25 group-hover:scale-110 transition-transform">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 9l3 3-3 3m5 0h3" />
              </svg>
            </div>
            <span className="text-lg font-black text-white tracking-tight">Zyad<span className="text-blue-400">.</span></span>
          </a>

          {/* Nav Links — desktop */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="px-4 py-2 text-sm font-semibold text-slate-400 hover:text-white rounded-xl hover:bg-white/5 transition-all"
              >
                {link}
              </a>
            ))}
          </nav>

          {/* CTA — desktop */}
          <a
            href="#contact"
            className="hidden md:flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold rounded-xl shadow-lg shadow-blue-500/20 transition-all hover:scale-105 active:scale-95"
          >
            Hire Me
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </a>

          {/* Hamburger — mobile */}
          <button
            onClick={() => setMobileMenuOpen(v => !v)}
            className="md:hidden w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-all"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
            ) : (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" /></svg>
            )}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-4 right-4 mt-2 p-4 rounded-2xl bg-[#0D1117]/95 backdrop-blur-xl border border-white/10 shadow-2xl flex flex-col gap-1">
            {navLinks.map(link => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-3 text-base font-bold text-slate-300 hover:text-white rounded-xl hover:bg-white/5 transition-all"
              >
                {link}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 py-3 bg-blue-600 text-white font-bold rounded-xl text-sm"
            >
              Hire Me
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </a>
          </div>
        )}
      </header>

      <main className="relative z-10">

        {/* ── HERO ── */}
        <section id="home" className="min-h-screen flex items-center px-4 sm:px-6 pt-24 sm:pt-28 pb-16 sm:pb-20">
          <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

            {/* Left: Text */}
            <div className="flex flex-col gap-6 sm:gap-8">
              {/* Badge */}
              <div className="inline-flex items-center gap-2.5 px-3 sm:px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-[10px] sm:text-xs font-black uppercase tracking-[0.15em] w-fit">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-400"></span>
                </span>
                Open to Opportunities
              </div>

              {/* Heading */}
              <div className="space-y-2 sm:space-y-3">
                <p className="text-slate-400 font-bold text-base sm:text-lg tracking-wide">Hello, I'm</p>
                <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black text-white leading-[0.9] tracking-tighter">
                  Zyad<br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-500 to-violet-500">
                    Saber
                  </span>
                </h1>
                <div className="flex items-center gap-3 pt-1 sm:pt-2">
                  <div className="h-px w-10 sm:w-12 bg-gradient-to-r from-blue-400 to-transparent"></div>
                  <p className="text-slate-300 font-bold text-lg sm:text-xl">Full Stack Developer</p>
                </div>
              </div>

              {/* Description */}
              <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-lg font-medium">
                I am a highly motivated Frontend Developer with over three years of experience in building dynamic and responsive web
                applications. I collaborate effectively with my team, ensuring project success through strong communication and a commitment
                to best practices. I'm skilled in HTML5, CSS3, JavaScript, TypeScript, React, and Next.js, and I thrive on learning new
                technologies to enhance my work
              </p>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 pt-1 sm:pt-2">
                <a
                  href="#projects"
                  className="px-6 sm:px-8 py-4 bg-white text-black font-black rounded-2xl shadow-2xl hover:scale-105 transition-all active:scale-95 flex items-center justify-center gap-2"
                >
                  View Work
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </a>
                <a
                  href={resumePdf}
                  download="Zyad_Saber_CV.pdf"
                  className="px-6 sm:px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-2xl hover:bg-white/10 hover:border-white/20 transition-all flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                  Download CV
                </a>
              </div>

              {/* Stats row */}
              <div className="flex items-center gap-6 sm:gap-8 pt-4 border-t border-white/5">
                {[
                  { value: '3+', label: 'Years Exp.' },
                  { value: `${PROJECTS.length}+`, label: 'Projects' },
                  { value: `${SKILLS.length}+`, label: 'Technologies' },
                ].map(stat => (
                  <div key={stat.label}>
                    <p className="text-xl sm:text-2xl font-black text-white">{stat.value}</p>
                    <p className="text-[10px] sm:text-xs text-slate-500 font-semibold uppercase tracking-wider">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Image Card — hidden on mobile/tablet, show on lg */}
            <div className="relative hidden lg:block">
              {/* Glow */}
              <div className="absolute inset-8 bg-gradient-to-tr from-blue-600/30 to-violet-600/30 blur-3xl rounded-[3rem] -z-10" />

              <div className="relative rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl aspect-[3/4] group">
                <img
                  src={personalImg}
                  alt="Zyad Saber"
                  className="w-full h-full object-cover object-top grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              </div>
            </div>

            {/* Mobile-only image (small, centered) */}
            <div className="lg:hidden relative mx-auto w-48 sm:w-64">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/30 to-violet-600/30 blur-2xl rounded-full -z-10" />
              <div className="rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl aspect-square">
                <img
                  src={personalImg}
                  alt="Zyad Saber"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── SKILLS ── */}
        <section id="skills" className="py-16 sm:py-28 overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/[0.02] to-transparent pointer-events-none" />
          <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-10 sm:mb-16 text-center">
            <p className="text-blue-400 text-xs font-black uppercase tracking-[0.2em] mb-3 sm:mb-4">What I Work With</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4 sm:mb-5">Tech Stack</h2>
            <p className="text-slate-400 text-base sm:text-lg font-medium max-w-xl mx-auto">
              Technologies and tools I use to bring ideas to life, built for speed and scale.
            </p>
          </div>
          <InfiniteSkills />
        </section>

        {/* ── PROJECTS ── */}
        <section id="projects" className="py-16 sm:py-28 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 sm:gap-8 mb-10 sm:mb-16">
              <div>
                <p className="text-blue-400 text-xs font-black uppercase tracking-[0.2em] mb-3 sm:mb-4">Portfolio</p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-3 sm:mb-4">Featured Work</h2>
                <p className="text-slate-400 text-base sm:text-lg font-medium max-w-md">
                  A selection of projects that showcase my skills and passion for development.
                </p>
              </div>
              <a
                href="https://github.com/ZyadSaber"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-5 sm:px-6 py-3 bg-white/5 border border-white/10 rounded-2xl text-white font-bold text-sm hover:bg-white/10 hover:border-white/20 transition-all group shrink-0 self-start sm:self-auto"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.43.372.823 1.102.823 2.222 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg>
                View All on GitHub
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </a>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
              {PROJECTS.map(project => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section id="about" className="py-16 sm:py-28 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-12 gap-6 sm:gap-8">

              {/* Big intro card */}
              <div className="lg:col-span-8 p-6 sm:p-10 lg:p-14 rounded-[2rem] sm:rounded-[2.5rem] bg-white/[0.03] border border-white/8 flex flex-col justify-between gap-8 sm:gap-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-72 h-72 bg-blue-500/10 blur-[100px] rounded-full pointer-events-none" />
                <div>
                  <p className="text-blue-400 text-xs font-black uppercase tracking-[0.2em] mb-4 sm:mb-6">About Me</p>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight mb-5 sm:mb-8">Get to<br />Know Me</h2>
                  <div className="space-y-4 sm:space-y-5 text-slate-400 text-base sm:text-lg leading-relaxed font-medium">
                    <p>
                      I'm a dedicated <span className="text-white font-bold">React Developer</span> and ambitious full-stack
                      engineer on a mission to build software that makes a difference. My journey started
                      with curiosity and evolved into a professional pursuit of craft.
                    </p>
                    <p>
                      When I'm not architecting new features, I'm in the digital arena. As a{' '}
                      <span className="text-white font-bold italic">Competitive Gamer</span>, I bring
                      the same focus and rapid problem-solving to my development work.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:gap-5">
                  {[
                    { icon: '🎓', label: 'Student', sub: 'Constant Learner', color: 'from-blue-500/20 to-blue-600/5' },
                    { icon: '🎮', label: 'Gamer', sub: 'Strategic Thinker', color: 'from-violet-500/20 to-violet-600/5' },
                    { icon: '💡', label: 'Problem Solver', sub: 'Creative Engineer', color: 'from-amber-500/20 to-amber-600/5' },
                    { icon: '🚀', label: 'Builder', sub: 'Ship Fast & Well', color: 'from-green-500/20 to-green-600/5' },
                  ].map(card => (
                    <div key={card.label} className={`flex items-center gap-3 sm:gap-4 p-3 sm:p-5 rounded-xl sm:rounded-2xl bg-gradient-to-br ${card.color} border border-white/5 hover:-translate-y-1 transition-all`}>
                      <span className="text-2xl sm:text-3xl">{card.icon}</span>
                      <div>
                        <h4 className="font-black text-white text-sm sm:text-base">{card.label}</h4>
                        <p className="text-slate-500 text-xs sm:text-sm font-semibold hidden sm:block">{card.sub}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Philosophy card */}
              <div className="lg:col-span-4 flex flex-col gap-8">
                <div className="flex-1 p-6 sm:p-8 rounded-[2rem] sm:rounded-[2.5rem] bg-gradient-to-b from-blue-600 to-violet-700 flex flex-col justify-between relative overflow-hidden">
                  <div className="absolute inset-0 opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
                  <div className="relative z-10">
                    <h3 className="text-xl sm:text-2xl font-black text-white mb-6 sm:mb-8">My Philosophy</h3>
                    <ul className="space-y-4 sm:space-y-5">
                      {[
                        'Clean, Scalable Code',
                        'User-Centric Design',
                        'Performance First',
                        'Clear Communication',
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <div className="mt-0.5 w-5 h-5 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                            <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                          </div>
                          <span className="text-blue-100 font-semibold text-sm sm:text-base">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <a
                    href="#contact"
                    className="relative z-10 mt-6 sm:mt-8 w-full py-3 sm:py-4 bg-white text-blue-700 font-black rounded-2xl text-center hover:scale-105 transition-all block text-sm sm:text-base"
                  >
                    Let's Collaborate →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section id="contact" className="py-16 sm:py-28 px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-blue-400 text-xs font-black uppercase tracking-[0.2em] mb-4 sm:mb-5">Get In Touch</p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-5 sm:mb-6 leading-tight">
              Let's Work<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-500">
                Together.
              </span>
            </h2>
            <p className="text-slate-400 text-base sm:text-lg font-medium mb-8 sm:mb-12 max-w-xl mx-auto">
              Have a project in mind or just want to chat? Feel free to reach out — I'm always open to new opportunities.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-4">
              <a
                href="mailto:zyad4work@gmail.com"
                className="flex items-center justify-center gap-3 px-6 sm:px-8 py-4 bg-white text-black font-black rounded-2xl shadow-2xl hover:scale-105 transition-all"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                Send Email
              </a>
              <a
                href="https://www.linkedin.com/in/zyadsaber/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 px-6 sm:px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-2xl hover:bg-white/10 transition-all"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                LinkedIn
              </a>
              <a
                href="https://github.com/ZyadSaber"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 px-6 sm:px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-2xl hover:bg-white/10 transition-all"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.43.372.823 1.102.823 2.222 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg>
                GitHub
              </a>
            </div>
          </div>
        </section>

      </main>

      {/* ── FOOTER ── */}
      <footer className="py-8 sm:py-10 border-t border-white/5 bg-black/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 text-center sm:text-left">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 9l3 3-3 3m5 0h3" />
              </svg>
            </div>
            <span className="font-black text-white text-base">Zyad Saber</span>
          </div>
          <p className="text-slate-500 text-sm font-semibold">
            © 2024 Zyad Saber. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            {[
              { href: 'https://github.com/ZyadSaber', icon: <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.43.372.823 1.102.823 2.222 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />, fill: true },
              { href: 'https://www.linkedin.com/in/zyadsaber/', icon: <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />, fill: true },
            ].map((social, i) => (
              <a
                key={i}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:border-white/20 flex items-center justify-center transition-all hover:scale-110"
              >
                <svg className="w-4 h-4" fill={social.fill ? 'currentColor' : 'none'} viewBox="0 0 24 24">
                  {social.icon}
                </svg>
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
