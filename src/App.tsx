/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, ChevronRight, Phone, Mail, MapPin, 
  Pipette, Settings2, Hammer, Gauge, 
  CheckCircle2, Award, Clock, Users, ArrowRight,
  ShieldCheck, Zap, Factory
} from 'lucide-react';
import { Page, Service, Project } from './types';
import { SERVICES, PROJECTS } from './constants';

// --- Sub-components ---

const Logo = () => (
  <div className="flex items-center gap-4 group">
    <div className="relative w-14 h-14 bg-primary flex items-center justify-center overflow-hidden border-2 border-accent-dark">
      {/* Recreating the TK Monogram style from the logo */}
      <div className="relative z-10 text-accent font-extrabold text-2xl flex flex-col items-center justify-center leading-none">
        <div className="flex items-baseline">
          <span className="font-serif">T</span>
          <span className="font-serif -ml-1.5">K</span>
        </div>
      </div>
      {/* Structural bars using light/dark variations */}
      <div className="absolute inset-0 opacity-20 flex justify-center gap-1.5 py-2">
        <div className="w-[1.5px] h-full bg-accent-light"></div>
        <div className="w-[1.5px] h-full bg-accent"></div>
        <div className="w-[1.5px] h-full bg-accent-dark"></div>
      </div>
    </div>
    <div className="flex flex-col">
      <div className="flex items-center gap-2">
         <span className="text-[11px] font-bold text-accent-light tracking-widest uppercase leading-none">鑫專鐵業</span>
      </div>
      <div className="text-xl font-extrabold text-primary tracking-tight leading-none flex items-center mt-0.5">
        THREE KIM <span className="text-[7px] align-top ml-1 mt-[-6px]">INDUSTRIAL</span>
      </div>
    </div>
  </div>
);

const SectionHeader = ({ subtitle, title, light = false }: { subtitle: string, title: string, light?: boolean }) => (
  <div className="space-y-4 mb-16 text-left">
    <div className="flex items-center gap-4">
      <div className="h-4 w-1.5 bg-accent"></div>
      <div className="h-4 w-0.5 bg-accent-light"></div>
      <span className="text-[11px] uppercase tracking-widest font-bold text-accent">{subtitle}</span>
    </div>
    <h2 className={`text-5xl md:text-7xl font-extrabold tracking-tight uppercase leading-[0.9] ${light ? 'text-white' : 'text-primary'}`}>
      {title}
    </h2>
  </div>
);

const PageBanner = ({ title, subtitle, image }: { title: string, subtitle: string, image: string }) => (
  <div className="relative h-[60vh] flex items-center bg-primary overflow-hidden pt-24">
    <div className="absolute inset-0">
      <img 
        src={image} 
        className="w-full h-full object-cover brightness-[0.6] contrast-110"
        alt={title}
      />
      <div className="absolute inset-0 bg-black/40"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent"></div>
    </div>
    <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 w-full">
      <div className="max-w-3xl space-y-6">
        <div className="inline-flex items-center gap-4">
          <div className="h-0.5 w-12 bg-accent"></div>
          <div className="h-0.5 w-4 bg-accent-light"></div>
          <span className="text-accent-light font-bold uppercase tracking-[0.4em] text-[12px]">{subtitle}</span>
        </div>
        <h1 className="text-6xl md:text-8xl font-black text-white leading-[0.9] tracking-tight uppercase">
          {title}
        </h1>
      </div>
    </div>
    {/* Decorative Technical Detail */}
    <div className="absolute bottom-0 right-0 p-8 border-t-2 border-l-2 border-accent/20 bg-primary/20 backdrop-blur-sm hidden md:block">
      <div className="text-accent font-mono text-[10px] uppercase tracking-widest">
        System_State: Active <br/>
        Page_Ref: 0x{Math.floor(Math.random() * 999).toString(16).toUpperCase()}
      </div>
    </div>
  </div>
);

const Navbar = ({ currentPage, setPage }: { currentPage: Page, setPage: (p: Page) => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const links: { id: Page, label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Products' },
    { id: 'projects', label: 'Portfolio' },
    { id: 'contact', label: 'Support' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white z-50 border-b-4 border-primary shadow-xl">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-24 flex items-center justify-between">
        <button onClick={() => setPage('home')} className="hover:opacity-80 transition-opacity">
          <Logo />
        </button>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-12">
          {links.map(link => (
            <button
              key={link.id}
              onClick={() => setPage(link.id)}
              className={`text-[13px] font-bold uppercase tracking-[0.2em] transition-all relative py-2 ${
                currentPage === link.id ? 'text-primary border-b-2 border-accent' : 'text-primary/50 hover:text-primary'
              }`}
            >
              {link.label}
            </button>
          ))}
          <button 
            onClick={() => setPage('contact')}
            className="bg-gold-gradient text-primary px-10 py-4 font-bold uppercase text-[12px] tracking-widest hover:brightness-110 active:scale-95 transition-all ml-4 border-2 border-primary shadow-[4px_4px_0px_#0A0A0A]"
          >
            Inquiry Center
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-primary" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden fixed inset-0 top-20 bg-white z-40 p-8 flex flex-col gap-6"
          >
            {links.map(link => (
              <button
                key={link.id}
                onClick={() => { setPage(link.id); setIsOpen(false); }}
                className={`text-left font-black uppercase text-3xl tracking-tighter ${
                  currentPage === link.id ? 'text-accent' : 'text-primary'
                }`}
              >
                {link.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = ({ setPage }: { setPage: (p: Page) => void }) => (
  <footer className="bg-primary text-white pt-20 pb-10">
    <div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-4 gap-12">
      <div className="space-y-6">
        <div className="invert grayscale brightness-200">
           <Logo />
        </div>
        <p className="text-gray-400 text-[11px] leading-relaxed uppercase tracking-widest">
          EST. 2008. Custom Metal Works & Autogate Systems. Providing structural excellence and precision fabrication for residential and industrial sectors.
        </p>
      </div>
      <div>
        <h4 className="font-bold text-accent-light uppercase text-[11px] tracking-widest mb-6 underline decoration-accent/30 decoration-2 underline-offset-8">Directory</h4>
        <ul className="space-y-3 text-gray-500 text-[11px] uppercase tracking-widest">
          <li><button onClick={() => setPage('home')} className="hover:text-accent transition-colors underline decoration-accent-light/30 underline-offset-4">Home</button></li>
          <li><button onClick={() => setPage('about')} className="hover:text-accent transition-colors underline decoration-accent-light/30 underline-offset-4">Company</button></li>
          <li><button onClick={() => setPage('services')} className="hover:text-accent transition-colors underline decoration-accent-light/30 underline-offset-4">Our Products</button></li>
          <li><button onClick={() => setPage('projects')} className="hover:text-accent transition-colors underline decoration-accent-light/30 underline-offset-4">Portfolio</button></li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold text-accent-light uppercase text-[11px] tracking-widest mb-6 underline decoration-accent/30 decoration-2 underline-offset-8">Specializations</h4>
        <ul className="space-y-3 text-gray-500 text-[11px] uppercase tracking-widest">
          <li>Aluminium Entry Gates</li>
          <li>Autogate Automation</li>
          <li>Stainless Steel Fabrications</li>
          <li>Awning & Pergola Systems</li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold text-accent-light uppercase text-[11px] tracking-widest mb-6 underline decoration-accent/30 decoration-2 underline-offset-8">Contact Unit</h4>
        <div className="space-y-4 text-gray-500 text-[11px] tracking-widest uppercase">
          <div className="flex gap-3">
            <MapPin size={14} className="text-accent flex-shrink-0" />
            <span className="leading-tight text-white">Kajang, Selangor <br/>Malaysia</span>
          </div>
          <div className="flex gap-3 items-center">
            <Phone size={14} className="text-accent flex-shrink-0" />
            <span className="text-white">+60 (0)3-XXXX XXXX</span>
          </div>
          <div className="flex gap-3 items-center">
            <Mail size={14} className="text-accent flex-shrink-0" />
            <span className="text-white">HQ@THREEKIM.COM.MY</span>
          </div>
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-4 md:px-8 mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-gray-600 uppercase tracking-widest">
      <div>&copy; 2024 THREE KIM INDUSTRIAL SDN BHD. ALL RIGHTS RESERVED.</div>
      <div className="flex gap-6">
        <span className="hover:text-accent cursor-pointer">Terms of Service</span>
        <span className="hover:text-accent cursor-pointer">Privacy Protocol</span>
      </div>
    </div>
  </footer>
);

// --- Page Components ---

const Home = ({ setPage }: { setPage: (p: Page) => void }) => {
  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section - Full Width Industrial Banner */}
      <section className="relative min-h-screen flex items-center bg-primary overflow-hidden">
        {/* Focused Autogate Image */}
        <div className="absolute inset-0">
           <img 
              src="input_file_4.png" 
              className="w-full h-full object-cover brightness-[0.7] contrast-110 shadow-inner"
              alt="Automated Folding Gate Installation"
           />
           {/* Controlled Overlay */}
           <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
           <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 w-full py-32 mt-20">
          <div className="max-w-4xl space-y-12">
            <div className="inline-flex items-center gap-4">
              <div className="h-0.5 w-12 bg-accent"></div>
              <span className="text-accent font-bold uppercase tracking-[0.4em] text-[12px]">Kajang Unit: KJ-G-202X</span>
            </div>
            
            <h1 className="text-6xl md:text-[110px] font-extrabold text-white leading-[0.9] tracking-tight uppercase">
              Precision <br />
              <span className="text-accent">Autogate Units</span>
            </h1>

            <p className="text-gray-300 text-xl lg:text-2xl uppercase tracking-tight max-w-2xl leading-relaxed border-l-4 border-accent pl-8">
              Structural metal fabrication engineered for the next generation of security. Specializing in high-cycle autogate automation and bespoke aluminium works.
            </p>
            
            <div className="flex flex-wrap gap-6 pt-10">
              <button 
                onClick={() => setPage('contact')}
                className="bg-gold-gradient text-primary px-14 py-6 font-bold uppercase text-[12px] tracking-[0.3em] hover:brightness-110 active:scale-95 transition-all shadow-[8px_8px_0px_#0A0A0A] border-2 border-primary"
              >
                Inquiry Unit
              </button>
              <button 
                onClick={() => setPage('services')}
                className="border-2 border-white text-white px-14 py-6 font-bold uppercase text-[12px] tracking-[0.3em] hover:bg-gold-gradient hover:text-primary hover:border-primary transition-all"
              >
                Product Archive
              </button>
            </div>
          </div>
        </div>

        {/* Technical Data Overlay */}
        <div className="absolute bottom-12 left-4 md:left-8 flex gap-12 font-bold text-white/40 text-[10px] uppercase tracking-widest hidden md:flex">
          <div className="flex flex-col">
            <span className="text-accent mb-1 border-b border-accent-dark/30 pb-0.5">TRANSMISSION</span>
            <span>ENCRYPTED_RF</span>
          </div>
          <div className="flex flex-col">
            <span className="text-accent-light mb-1 border-b border-accent-dark/30 pb-0.5">POWER_STAG</span>
            <span>230V / 24V_DC</span>
          </div>
          <div className="flex flex-col">
            <span className="text-accent-dark mb-1 border-b border-accent-dark/30 pb-0.5">CYCLE_LOG</span>
            <span>500K_TESTED</span>
          </div>
        </div>
      </section>

      {/* Stats - Structural Grid (Yellow Background Block) */}
      <section className="corporate-block-accent">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-2 md:grid-cols-4 divide-x-2 divide-primary/20">
          {[
            { label: 'Market Tenure', value: '15+ YRS', code: 'BASE_08' },
            { label: 'Deployed Units', value: '5,000+', code: 'LOG_SY' },
            { label: 'Quality Control', value: '100%', code: 'TECH_QA' },
            { label: 'Support Link', value: 'ACTIVE', code: 'SYS_ON' },
          ].map((stat, i) => (
            <div key={i} className="p-10 space-y-4 group">
              <div className="text-[10px] font-bold text-primary/40 uppercase tracking-widest">{stat.code}</div>
              <div className="text-5xl font-extrabold text-primary">{stat.value}</div>
              <div className="text-[12px] text-primary/60 uppercase tracking-widest font-bold">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Corporate Profile - Dark Block */}
      <section className="corporate-block-dark">
         <div className="max-w-7xl mx-auto px-4 md:px-8 grid lg:grid-cols-2 gap-24 items-center">
            <div className="space-y-12">
               <SectionHeader subtitle="01. Enterprise Core" title="Heritage & Integrity" light />
               <div className="space-y-8 text-gray-400 text-lg uppercase tracking-tight leading-relaxed font-medium">
                  <p className="text-white border-l-2 border-accent pl-6 bg-white/5 py-6">
                    Three Kim Industrial represents the standard in metal fabrication. Since 2008, our Kajang-based unit has served the industrial and residential sectors with unwavering commitment to structural integrity.
                  </p>
                  <p>
                    We specialize in high-spec aluminium folding gates, stainless steel structures, and state-of-the-art autogate automation. Every project is a testament to our engineering heritage.
                  </p>
               </div>
               <button 
                 onClick={() => setPage('about')}
                 className="text-accent font-bold uppercase text-[12px] tracking-widest flex items-center gap-4 hover:translate-x-4 transition-transform group"
               >
                 View Profile <div className="h-px w-12 bg-accent group-hover:w-20 transition-all"></div>
               </button>
            </div>
            <div className="relative border-4 border-white/10 p-2 contrast-110 brightness-90 bg-primary/50">
               <img src="input_file_0.png" alt="Steel Fabrication" className="w-full h-[500px] object-cover" />
               <div className="absolute bottom-0 right-0 p-8 text-accent font-bold text-6xl opacity-10 uppercase select-none">Fabrication</div>
            </div>
         </div>
      </section>

      {/* Capabilities - Gold/White Block */}
      <section className="corporate-block-gold-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <SectionHeader subtitle="02. Capability Log" title="Technical Units" light />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service, i) => (
              <div key={i} className="bg-white border-2 border-primary p-12 space-y-8 shadow-2xl relative group hover:translate-y-[-8px] transition-all duration-500">
                 <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                    <Factory size={64} className="text-primary" />
                 </div>
                 <h3 className="text-3xl font-extrabold tracking-tight uppercase text-primary leading-none">{service.title}</h3>
                 <p className="text-gray-500 text-[13px] uppercase tracking-tight leading-relaxed line-clamp-4">
                   {service.description}
                 </p>
                 <div className="h-0.5 w-12 bg-accent group-hover:w-full transition-all duration-500"></div>
                 <button 
                   onClick={() => setPage('services')}
                   className="text-accent font-bold uppercase text-[11px] tracking-widest flex items-center gap-2 group-hover:translate-x-2 transition-transform"
                 >
                   Technical Registry <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
                 </button>
              </div>
            ))}
          </div>
          
          {/* Secondary Industrial Image Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-24 opacity-80 hover:opacity-100 transition-all duration-1000">
             <img src="input_file_1.png" className="w-full h-40 object-cover border-2 border-white" alt="Installation 1" />
             <img src="input_file_2.png" className="w-full h-40 object-cover border-2 border-white" alt="Detail 2" />
             <img src="input_file_3.png" className="w-full h-40 object-cover border-2 border-white" alt="Installation 3" />
             <img src="input_file_5.png" className="w-full h-40 object-cover border-2 border-white" alt="Detail 4" />
          </div>
        </div>
      </section>
    </div>
  );
};

const About = () => {
  return (
    <div className="animate-in fade-in duration-700">
      <PageBanner 
        title="Industrial Heritage" 
        subtitle="Since 2008" 
        image="input_file_5.png"
      />

      {/* Content - Light Block */}
      <section className="corporate-block-light">
         <div className="max-w-7xl mx-auto px-4 md:px-8 grid lg:grid-cols-12 gap-24">
            <div className="lg:col-span-7 space-y-12">
               <div className="space-y-10 text-primary uppercase tracking-tight leading-relaxed text-[15px] font-medium">
                  <p className="text-2xl font-bold normal-case border-l-4 border-accent pl-8 py-4 bg-primary/5 shadow-inner">
                    THREE KIM INDUSTRIAL represents a decade and a half of engineering consistency. Headquartered in Kajang, we operate a high-output fabrication unit specializing in physical property security and automated entry systems.
                  </p>
                  <p>
                    Our manufacturing protocols are centered around structural longevity. By utilizing heavy-gauge materials and high-precision welding, we ensure that every unit deployed into the field meets or exceeds the industry's durability benchmarks.
                  </p>
                  <p>
                    From bespoke aluminium folding gates to massive industrial perimeter solutions, our engineering team manages the full lifecycle of fabrication: theoretical design, synthesis, deployment, and long-term maintenance.
                  </p>
               </div>
               
               <div className="grid grid-cols-2 md:grid-cols-3 gap-0 border-2 border-primary divide-x-2 divide-primary shadow-xl">
                {[
                  { label: 'Market Tenure', value: '15+ YR' },
                  { label: 'Unit Code', value: 'KJ-01' },
                  { label: 'Output Log', value: '5K+' },
                ].map((stat, i) => (
                  <div key={i} className="p-10 space-y-2 bg-white hover:bg-bg-light transition-colors">
                    <div className="text-4xl font-extrabold text-primary tracking-tighter">{stat.value}</div>
                    <div className="text-[11px] font-bold text-gray-500 uppercase tracking-widest">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5 space-y-8">
               <div className="relative border-4 border-primary p-2 contrast-110 brightness-100 shadow-[20px_20px_0px_#fce49b]">
                  <img src="input_file_6.png" alt="Fabrication Unit" className="w-full h-[500px] object-cover" />
               </div>
               <div className="grid grid-cols-2 gap-4">
                  <div className="h-40 border-2 border-primary overflow-hidden">
                    <img src="input_file_2.png" className="w-full h-full object-cover" />
                  </div>
                  <div className="h-40 border-2 border-primary overflow-hidden">
                    <img src="input_file_1.png" className="w-full h-full object-cover" />
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Mission - Gold/White Block */}
      <section className="corporate-block-gold-white">
         <div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-3 gap-16 items-center">
            <div className="md:col-span-2 space-y-8">
               <SectionHeader subtitle="02. Objective Log" title="Structural Mission" light />
               <p className="text-white text-3xl font-black uppercase tracking-tight leading-tight max-w-3xl drop-shadow-sm">
                 To engineer the most reliable, high-integrity metal solutions for every property we serve. We don't just build gates—we deploy security frameworks for the next generation.
               </p>
            </div>
            <div className="bg-primary p-12 space-y-6 border-2 border-white/20 rotate-3 shadow-2xl relative overflow-hidden group">
               <div className="absolute inset-0 metal-texture opacity-30 group-hover:opacity-50 transition-opacity"></div>
               <div className="relative z-10">
                  <div className="text-accent mb-6"><ShieldCheck size={48} /></div>
                  <h4 className="text-white text-xl font-extrabold uppercase tracking-tight">Zero Failure Protocol</h4>
                  <p className="text-gray-400 text-[11px] uppercase tracking-widest leading-relaxed mt-4">
                    Every autogate component is strictly tested for 500,000 operational cycles before structural handover.
                  </p>
               </div>
            </div>
         </div>
      </section>

      {/* Workshop Gallery Snippet */}
      <section className="corporate-block-light overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <SectionHeader subtitle="03. Visual Audit" title="Fabrication Unit" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 transition-all duration-700">
            <img src="input_file_0.png" className="aspect-square object-cover border-2 border-primary" alt="Unit 1" />
            <img src="input_file_1.png" className="aspect-square object-cover border-2 border-primary" alt="Unit 2" />
            <img src="input_file_2.png" className="aspect-square object-cover border-2 border-primary" alt="Unit 3" />
            <img src="input_file_3.png" className="aspect-square object-cover border-2 border-primary" alt="Unit 4" />
          </div>
        </div>
      </section>
    </div>
  );
};

const ServicesPage = () => {
  return (
    <div className="animate-in fade-in duration-700">
      <PageBanner 
        title="Technical Registry" 
        subtitle="Unit Specifications" 
        image="input_file_0.png"
      />

      {/* Feature - Gold/White Block */}
      <section className="corporate-block-gold-white">
         <div className="max-w-7xl mx-auto px-4 md:px-8">
            <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter leading-none mb-8 drop-shadow-md">
              High-durability metal works <br/> engineered for property management.
            </h2>
            <p className="text-white/80 text-xl font-bold uppercase tracking-tight max-w-3xl border-l-2 border-white pl-8">
               Our unified systems integrate structural metal works with state-of-the-art automation. Optimized for residential security and industrial logistics.
            </p>
         </div>
      </section>

      {/* Registry Grid - Light Block */}
      <section className="corporate-block-light">
         <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-16">
            {SERVICES.map((service, i) => (
              <div key={service.id} className="bg-white p-12 md:p-16 border-2 border-primary group hover:bg-primary transition-all duration-700 grid lg:grid-cols-12 gap-16 items-center relative overflow-hidden shadow-[15px_15px_0px_#dab978] hover:shadow-none">
                  <div className="lg:col-span-5 space-y-10">
                     <div className="text-accent group-hover:text-accent-light transition-colors">
                        {service.id.includes('gate') && <ShieldCheck size={64} />}
                        {service.id.includes('auto') && <Settings2 size={64} />}
                        {service.id.includes('steel') && <Factory size={64} />}
                        {service.id.includes('awn') && <Hammer size={64} />}
                     </div>
                     <div className="space-y-4">
                        <span className="text-[12px] font-bold text-accent-dark uppercase tracking-[0.4em]">UNIT_CLASS: {service.id.toUpperCase()}</span>
                        <h2 className="text-5xl font-extrabold tracking-tight text-primary group-hover:text-accent transition-all uppercase leading-none">{service.title}</h2>
                     </div>
                  </div>
                  <div className="lg:col-span-4 space-y-10">
                     <p className="text-lg text-text-dark group-hover:text-gray-400 transition-colors uppercase tracking-tight leading-relaxed font-medium">
                        {service.longDescription}
                     </p>
                     <div className="flex gap-4">
                        <button className="bg-gold-gradient text-primary px-10 py-5 font-bold uppercase text-[11px] tracking-widest group-hover:scale-105 transition-all border-2 border-primary shadow-[4px_4px_0px_#0A0A0A]">
                           Technical Inquiry
                        </button>
                     </div>
                  </div>
                  <div className="lg:col-span-3 h-full transition-all duration-700 border-2 border-primary overflow-hidden hidden lg:block">
                     <img 
                       src={i % 2 === 0 ? 'input_file_1.png' : 'input_file_6.png'} 
                       className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                       alt={service.title}
                     />
                  </div>
                  
                  {/* Decorative Logic Index */}
                  <div className="absolute top-0 right-0 p-12 text-[120px] font-black text-primary/5 group-hover:text-white/5 select-none leading-none tracking-tighter">
                    {String(i + 1).padStart(2, '0')}
                  </div>
              </div>
            ))}
         </div>
      </section>

      {/* Structural Support - Dark Block */}
      <section className="corporate-block-dark py-40">
         <div className="max-w-7xl mx-auto px-4 md:px-8 text-center space-y-16">
            <SectionHeader subtitle="02. Logic Link" title="Need Bespoke Specification?" light />
            <p className="text-gray-400 text-xl uppercase tracking-widest max-w-4xl mx-auto font-medium">
              Every site has unique structural requirements. Our technical draftsmen can produce CAD blueprints for custom gate dimensions and material loads.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 grayscale brightness-50 opacity-40 py-12">
               <img src="https://images.unsplash.com/photo-1503387762-592dea58ef21?auto=format&fit=crop&q=80&w=400" className="aspect-video object-cover" />
               <img src="https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=400" className="aspect-video object-cover" />
               <img src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=400" className="aspect-video object-cover" />
               <img src="https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&q=80&w=400" className="aspect-video object-cover" />
            </div>
            <button className="bg-gold-gradient text-primary px-20 py-7 font-bold uppercase text-[14px] tracking-widest hover:brightness-110 active:scale-95 transition-all shadow-[12px_12px_0px_#0A0A0A] relative z-10 border-2 border-primary">
               Contact Draftsman
            </button>
         </div>
      </section>
    </div>
  );
};

const ProjectsPage = () => {
  return (
    <div className="animate-in fade-in duration-700">
      <PageBanner 
        title="Verified Units" 
        subtitle="Operational Archive" 
        image="input_file_3.png"
      />

      {/* Deployed Stats - gold/white block */}
      <section className="corporate-block-gold-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          <div>
            <div className="text-6xl font-black text-white drop-shadow-md">5K+</div>
            <div className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-80">Units_Deployed</div>
          </div>
          <div>
            <div className="text-6xl font-black text-white drop-shadow-md">99%</div>
            <div className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-80">Uptime_Log</div>
          </div>
          <div>
            <div className="text-6xl font-black text-white drop-shadow-md">15YR</div>
            <div className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-80">Field_Tenure</div>
          </div>
          <div>
            <div className="text-6xl font-black text-white drop-shadow-md">100%</div>
            <div className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-80">Klang_Base</div>
          </div>
        </div>
      </section>

      {/* Grid Portfolio - Light Block */}
      <section className="corporate-block-light">
         <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-0 border-2 border-primary divide-x-2 divide-y-2 divide-primary shadow-2xl">
              {PROJECTS.map((project) => (
                <div key={project.id} className="bg-white p-8 group cursor-pointer hover:bg-primary transition-all duration-500 relative overflow-hidden">
                  <div className="aspect-square mb-8 overflow-hidden border-2 border-primary bg-primary relative group-hover:brightness-100 transition-all duration-700">
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    <div className="absolute top-6 right-6 bg-accent text-primary px-4 py-2 text-[10px] font-bold uppercase tracking-widest shadow-xl">LOG_REF: {project.id.toUpperCase()}</div>
                  </div>
                  <div className="space-y-4">
                     <span className="text-[12px] font-bold text-accent-light uppercase tracking-[0.3em] block">{project.category}</span>
                     <h3 className="text-3xl font-extrabold text-primary tracking-tight uppercase group-hover:text-white transition-colors leading-[0.9]">{project.title}</h3>
                     <p className="text-gray-500 group-hover:text-gray-400 text-[11px] uppercase tracking-widest leading-relaxed font-medium">{project.description}</p>
                  </div>
                  <div className="mt-8 pt-8 border-t border-primary/10 group-hover:border-white/10 flex justify-between items-center">
                     <span className="text-accent font-bold text-[11px] uppercase tracking-widest group-hover:text-accent-light transition-colors">Case Study</span>
                     <ArrowRight size={20} className="text-accent group-hover:text-accent-light group-hover:translate-x-4 transition-transform transition-colors" />
                  </div>
                </div>
              ))}
            </div>
         </div>
      </section>

      {/* Performance Summary - Yellow Block */}
      <section className="corporate-block-accent relative overflow-hidden">
         <div className="absolute right-0 top-0 w-1/2 h-full grayscale opacity-20 pointer-events-none hidden lg:block">
            <img src="https://images.unsplash.com/photo-1503387762-592dea58ef21?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover" alt="Construction detail" />
         </div>
         <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col lg:flex-row gap-24 items-center relative z-10">
            <div className="lg:w-1/2 space-y-12">
               <SectionHeader subtitle="02. Performance Brief" title="System Reliability" />
               <p className="text-primary text-2xl font-bold uppercase tracking-tight leading-relaxed">
                  Our portfolio represents a rigorous record of durability. 98% of our autogate systems installed over 15 years ago are still in full operational status today.
               </p>
               <div className="flex gap-4">
                  <button className="border-4 border-primary px-12 py-5 text-primary font-bold uppercase tracking-widest hover:bg-primary hover:text-white transition-all">
                    Technical Archive
                  </button>
               </div>
            </div>
            <div className="lg:w-1/2 relative">
               <div className="aspect-video bg-primary p-4 border-4 border-primary">
                  <img src="input_file_6.png" alt="Technical Detail" className="w-full h-full object-cover" />
               </div>
            </div>
         </div>
      </section>
    </div>
  );
};

const ContactPage = () => {
  return (
    <div className="animate-in fade-in duration-700">
      <PageBanner 
        title="Inquiry Center" 
        subtitle="Operational Support" 
        image="input_file_4.png"
      />

      {/* Corporate Support Hub */}
      <section className="corporate-block-light !py-24 bg-grid-industrial">
         <div className="max-w-7xl mx-auto px-4 md:px-8 grid lg:grid-cols-12 gap-16 lg:gap-24 relative z-10">
            
            {/* Left Column: Direct Comms */}
            <div className="lg:col-span-5 space-y-12">
               <div className="space-y-6">
                  <SectionHeader subtitle="01. Comms Protocol" title="Connect with HQ." />
                  <p className="text-gray-600 text-[15px] uppercase tracking-widest leading-relaxed border-l-2 border-accent pl-6">
                     Establish a direct link with our technical unit. We provide full-spectrum support from initial site baseline assessments to custom structural fabrication blueprints.
                  </p>
               </div>

               <div className="space-y-4">
                  {[
                    { icon: MapPin, label: 'Unit Location', val: 'Kajang, Selangor, Malaysia' },
                    { icon: Phone, label: 'Operational Line', val: '+60 (0)3-XXXX XXXX' },
                    { icon: Mail, label: 'Transmission', val: 'HQ@THREEKIM.COM.MY' },
                    { icon: Clock, label: 'Shift Range', val: 'MON - SAT / 09:00 - 18:00' }
                  ].map((item, i) => (
                    <div key={i} className="group bg-white p-6 border-2 border-primary/10 flex items-center gap-6 hover:border-accent hover:shadow-xl transition-all duration-300">
                       <div className="w-12 h-12 bg-primary flex items-center justify-center text-accent">
                          <item.icon size={20} />
                       </div>
                       <div>
                          <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{item.label}</div>
                          <div className="text-sm font-bold text-primary uppercase">{item.val}</div>
                       </div>
                    </div>
                  ))}
               </div>
            </div>

            {/* Right Column: Specification Form */}
            <div className="lg:col-span-7">
               <div className="bg-white border-4 border-primary p-12 md:p-16 relative shadow-2xl">
                  <div className="absolute top-0 right-0 p-8 border-b-2 border-l-2 border-primary/5">
                     <Settings2 className="text-primary/10" size={48} />
                  </div>
                  
                  <div className="mb-12 space-y-2">
                     <span className="text-accent font-bold text-[11px] uppercase tracking-[0.3em]">SECURE_TRANSMISSION</span>
                     <h3 className="text-3xl font-black text-primary uppercase tracking-tight">Technical Specification Form</h3>
                  </div>

                  <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                     <div className="grid md:grid-cols-2 gap-8">
                        <div className="space-y-2">
                           <label className="text-[10px] font-bold uppercase text-gray-500 tracking-widest">Requester / Entity Name</label>
                           <input 
                             type="text" 
                             className="w-full border-2 border-primary/10 p-4 focus:border-accent focus:bg-accent/5 outline-none transition-all uppercase font-bold text-sm" 
                             placeholder="REGISTRY_ID..." 
                           />
                        </div>
                        <div className="space-y-2">
                           <label className="text-[10px] font-bold uppercase text-gray-500 tracking-widest">Contact Signal (Phone)</label>
                           <input 
                             type="text" 
                             className="w-full border-2 border-primary/10 p-4 focus:border-accent focus:bg-accent/5 outline-none transition-all uppercase font-bold text-sm" 
                             placeholder="COMMS_CHANNEL..." 
                           />
                        </div>
                     </div>

                     <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase text-gray-500 tracking-widest">Transmission Email</label>
                        <input 
                          type="email" 
                          className="w-full border-2 border-primary/10 p-4 focus:border-accent-light focus:bg-accent/5 outline-none transition-all uppercase font-bold text-sm" 
                          placeholder="REPLY_POINT@EMAIL.COM" 
                        />
                     </div>

                     <div className="space-y-3">
                        <label className="text-[10px] font-bold uppercase text-gray-500 tracking-widest">Unit Classification</label>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                           {['Autogates', 'Aluminium', 'Steel', 'Awning'].map((type) => (
                              <div key={type} className="relative">
                                 <input type="radio" name="class" id={type} className="peer hidden" />
                                 <label htmlFor={type} className="block text-center border-2 border-primary/10 py-3 uppercase font-bold text-[9px] tracking-widest cursor-pointer peer-checked:bg-primary peer-checked:text-accent peer-checked:border-primary transition-all">
                                    {type}
                                 </label>
                              </div>
                           ))}
                        </div>
                     </div>

                     <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase text-gray-500 tracking-widest">Project Requirements (Detailed Brief)</label>
                        <textarea 
                          className="w-full border-2 border-primary/10 p-5 focus:border-accent focus:bg-accent/5 outline-none transition-all uppercase font-bold text-sm min-h-[140px]" 
                          placeholder="SPECIFY_DIMENSIONS_AND_SITE_CONDITIONS..."
                        ></textarea>
                     </div>

                     <button className="w-full bg-gold-gradient text-primary py-5 font-black uppercase text-[12px] tracking-[0.4em] hover:brightness-110 active:scale-95 transition-all border-4 border-primary shadow-xl">
                        Transmit Proposal
                     </button>
                  </form>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [page, setPage] = useState<Page>('home');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-accent selection:text-primary">
      <Navbar currentPage={page} setPage={setPage} />
      
      <main className="flex-grow">
        {page === 'home' && <Home setPage={setPage} />}
        {page === 'about' && <About />}
        {page === 'services' && <ServicesPage />}
        {page === 'projects' && <ProjectsPage />}
        {page === 'contact' && <ContactPage />}
      </main>

      <Footer setPage={setPage} />

      {/* Mobile Sticky CTA */}
      <div className="md:hidden fixed bottom-6 left-6 right-6 z-40">
        <button 
          onClick={() => setPage('contact')}
          className="w-full bg-gold-gradient text-primary py-5 font-black uppercase text-[10px] tracking-[0.3em] shadow-2xl border-2 border-primary"
        >
          Request Quote
        </button>
      </div>
    </div>
  );
}

