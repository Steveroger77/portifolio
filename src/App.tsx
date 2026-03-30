/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Github, 
  Mail, 
  ExternalLink, 
  Code2, 
  Database, 
  Cpu, 
  Globe, 
  Terminal, 
  Award, 
  GraduationCap,
  ChevronRight,
  Phone
} from 'lucide-react';
import Aurora from './components/Aurora';
import { RESUME_DATA } from './constants';
import { cn } from './lib/utils';

const Section = ({ children, className, id }: { children: React.ReactNode; className?: string; id?: string }) => (
  <motion.section
    id={id}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    className={cn("py-20 px-6 max-w-6xl mx-auto", className)}
  >
    {children}
  </motion.section>
);

const GlassCard = ({ children, className }: { children: React.ReactNode; className?: string; key?: React.Key }) => (
  <div className={cn("glass glass-hover rounded-3xl p-8", className)}>
    {children}
  </div>
);

export default function App() {
  const [showPhone, setShowPhone] = useState(false);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Background Layer */}
      <div className="fixed inset-0 -z-20 bg-[#020617]" />
      
      {/* Aurora Layer */}
      <div className="fixed inset-0 -z-10 pointer-events-none opacity-50">
        <Aurora
          colorStops={["#1e3a8a", "#4c1d95", "#1e40af"]}
          blend={0.5}
          amplitude={1.4}
          speed={0.2}
        />
      </div>
      
      <div className="relative z-10">
        {/* Navigation */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 glass px-6 py-3 rounded-full flex items-center gap-8 text-sm font-medium">
        <a href="#about" className="hover:text-white transition-colors">About</a>
        <a href="#skills" className="hover:text-white transition-colors">Skills</a>
        <a href="#projects" className="hover:text-white transition-colors">Projects</a>
        <a href="#education" className="hover:text-white transition-colors">Education</a>
      </nav>

      {/* Hero Section */}
      <Section id="about" className="min-h-screen flex flex-col justify-center pt-32">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass text-xs font-semibold tracking-widest uppercase text-white mb-6">
            Available for SDE Roles
          </span>
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-6 text-gradient leading-[1.1]">
            {RESUME_DATA.name}
          </h1>
          <p className="text-xl md:text-2xl text-white/60 max-w-2xl leading-relaxed mb-10">
            {RESUME_DATA.role}. <span className="text-white/90">{RESUME_DATA.summary}</span>
          </p>
          
          <div className="flex flex-wrap gap-4">
            <a 
              href={RESUME_DATA.socials.email}
              className="px-8 py-4 rounded-full bg-white text-black font-bold hover:bg-blue-100 transition-all duration-300 flex items-center gap-2"
            >
              <Mail size={18} />
              Get in touch
            </a>
            <div className="flex gap-2">
              <a 
                href={RESUME_DATA.socials.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-14 h-14 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                <Github size={20} />
              </a>
              <button 
                onClick={() => setShowPhone(!showPhone)}
                className={cn(
                  "h-14 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-all duration-300",
                  showPhone ? "w-auto px-6 gap-3" : "w-14"
                )}
              >
                <Phone size={20} />
                {showPhone && (
                  <span className="text-sm font-mono font-bold whitespace-nowrap">
                    {RESUME_DATA.phone}
                  </span>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </Section>

      {/* Skills Section */}
      <Section id="skills">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <h2 className="text-4xl font-bold tracking-tight mb-4">Technical Arsenal</h2>
            <p className="text-white/50">A comprehensive toolkit for building modern, scalable applications.</p>
          </div>
          
          <GlassCard className="flex flex-col gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-white">
              <Terminal size={24} />
            </div>
            <h3 className="text-xl font-bold">Languages</h3>
            <div className="flex flex-wrap gap-2">
              {RESUME_DATA.skills.languages.map(s => (
                <span key={s} className="px-3 py-1 rounded-lg bg-white/5 text-sm">{s}</span>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="flex flex-col gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-white">
              <Code2 size={24} />
            </div>
            <h3 className="text-xl font-bold">Frameworks</h3>
            <div className="flex flex-wrap gap-2">
              {RESUME_DATA.skills.frameworks.map(s => (
                <span key={s} className="px-3 py-1 rounded-lg bg-white/5 text-sm">{s}</span>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="flex flex-col gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-white">
              <Database size={24} />
            </div>
            <h3 className="text-xl font-bold">Databases</h3>
            <div className="flex flex-wrap gap-2">
              {RESUME_DATA.skills.databases.map(s => (
                <span key={s} className="px-3 py-1 rounded-lg bg-white/5 text-sm">{s}</span>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="flex flex-col gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-white">
              <Cpu size={24} />
            </div>
            <h3 className="text-xl font-bold">AI & ML</h3>
            <div className="flex flex-wrap gap-2">
              {RESUME_DATA.skills.ai.map(s => (
                <span key={s} className="px-3 py-1 rounded-lg bg-white/5 text-sm">{s}</span>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="flex flex-col gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-white">
              <Globe size={24} />
            </div>
            <h3 className="text-xl font-bold">Tools</h3>
            <div className="flex flex-wrap gap-2">
              {RESUME_DATA.skills.tools.map(s => (
                <span key={s} className="px-3 py-1 rounded-lg bg-white/5 text-sm">{s}</span>
              ))}
            </div>
          </GlassCard>
        </div>
      </Section>

      {/* Projects Section */}
      <Section id="projects">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-5xl font-bold tracking-tight mb-4">Featured Projects</h2>
            <p className="text-white/50">Real-world applications built with precision and care.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {RESUME_DATA.projects.map((project, i) => (
            <motion.div
              key={project.title}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <GlassCard className="h-full flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <div className="px-3 py-1 rounded-full bg-white/10 text-white text-xs font-bold uppercase tracking-wider">
                    {project.year}
                  </div>
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-2 rounded-full glass hover:bg-white/10 transition-colors"
                  >
                    <ExternalLink size={18} />
                  </a>
                </div>
                <h3 className="text-3xl font-bold mb-2">{project.title}</h3>
                <p className="text-white/80 font-medium mb-4">{project.subtitle}</p>
                <p className="text-white/60 mb-8 flex-grow leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map(t => (
                    <span key={t} className="text-xs font-semibold px-3 py-1 rounded-full glass">
                      {t}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Education & Certs */}
      <Section id="education">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-white">
                <GraduationCap size={24} />
              </div>
              <h2 className="text-4xl font-bold">Education</h2>
            </div>
            <div className="space-y-6">
              {RESUME_DATA.education.map((edu, i) => (
                <GlassCard key={i} className="relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <GraduationCap size={80} />
                  </div>
                  <div className="text-white font-bold text-sm mb-1">{edu.duration}</div>
                  <h3 className="text-xl font-bold mb-1">{edu.degree}</h3>
                  <p className="text-white/60 mb-2">{edu.institution}</p>
                  <div className="inline-block px-3 py-1 rounded-lg bg-white/5 text-sm font-mono">
                    GPA: {edu.gpa}
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-white">
                <Award size={24} />
              </div>
              <h2 className="text-4xl font-bold">Certifications</h2>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {RESUME_DATA.certifications.map((cert, i) => (
                <a 
                  key={i} 
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <GlassCard className="p-6 flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                      <div className="w-2 h-2 rounded-full bg-white" />
                      <span className="font-medium">{cert.name}</span>
                    </div>
                    <ExternalLink size={16} className="opacity-0 group-hover:opacity-100 transition-opacity text-white" />
                  </GlassCard>
                </a>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5 mt-20">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-2xl font-bold tracking-tighter">
            SAI <span className="text-white">SATHWIK</span>
          </div>
          <div className="flex gap-8 text-sm text-white/40">
            <a href={RESUME_DATA.socials.email} className="hover:text-white transition-colors">Email</a>
            <a href={RESUME_DATA.socials.github} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
            <a href={RESUME_DATA.socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
          </div>
          <div className="text-sm text-white/20">
            {/* Copyright removed as per request */}
          </div>
        </div>
      </footer>
    </div>
  </div>
);
}
