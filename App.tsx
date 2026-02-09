
import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  Phone, 
  Languages, 
  Code, 
  Palette, 
  Globe, 
  ExternalLink,
  MapPin,
  Calendar,
  Briefcase,
  GraduationCap,
  Sparkles,
  ArrowUpRight,
  Zap,
  MessageCircle,
  Smartphone,
  Layers,
  Brain,
  Headphones,
  Lightbulb,
  Users
} from 'lucide-react';

const App: React.FC = () => {
  const [time, setTime] = useState(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen px-4 py-12 md:px-8 lg:px-24 max-w-[1400px] mx-auto selection:bg-white selection:text-black">
      
      {/* Header */}
      <header className="mb-10 animate-fade-in flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-2">
           <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
           <span className="text-zinc-500 text-[10px] font-bold uppercase tracking-[0.3em]">Ready for Data Vimenca</span>
        </div>
        <div className="text-zinc-600 text-[10px] font-bold uppercase tracking-widest flex items-center gap-4">
          <span>SANTO DOMINGO • {time}</span>
        </div>
      </header>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 auto-rows-min">
        
        {/* Profile Card */}
        <div className="md:col-span-8 md:row-span-2 bento-card p-8 md:p-12 flex flex-col justify-between group">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="w-32 h-32 rounded-[2.5rem] overflow-hidden border border-white/10 group-hover:scale-[1.02] transition-transform duration-700 shadow-2xl">
              <img 
                src="https://i.postimg.cc/MTsJJtnh/Identification.jpg" 
                alt="Elie Christopher R." 
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h1 className="text-4xl md:text-7xl font-bold tracking-tighter text-white mb-2 leading-[0.9]">
                ELIE <br /> CHRISTOPHER R.
              </h1>
              <p className="text-zinc-400 text-lg md:text-xl font-medium max-w-md mt-6 leading-relaxed">
                Multilingual Tech & Customer Service Specialist.
              </p>
            </div>
          </div>
          <div className="mt-12 flex flex-wrap gap-2">
            {['Vibe Coder', 'Graphic Designer', 'Mobile OS Specialist', 'Multilingual'].map((tag) => (
              <span key={tag} className="px-4 py-2 bg-white/5 border border-white/5 rounded-full text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-default">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* About Card / Professional Summary */}
        <div className="md:col-span-4 md:row-span-2 bento-card p-8 bg-zinc-900/40 border-zinc-800/40 flex flex-col justify-between group">
          <div className="flex justify-between items-start mb-6">
            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">About Me</span>
            <Sparkles size={16} className="text-zinc-700 group-hover:text-amber-400 transition-colors duration-500" />
          </div>
          <div className="h-full flex flex-col justify-center">
            <p className="text-zinc-300 text-sm leading-relaxed font-medium mb-6 italic">
              "Tech-savvy professional and Graphic Designer with a strong background in digital troubleshooting and multilingual communication. Ready to leverage my 'Vibe Coder' logic to provide exceptional service."
            </p>
            <div className="space-y-4">
               <div className="flex items-center gap-3">
                  <Calendar size={14} className="text-zinc-600" />
                  <span className="text-xs text-zinc-400">Born: Nov 18, 2001</span>
               </div>
               <div className="flex items-center gap-3">
                  <MapPin size={14} className="text-zinc-600" />
                  <span className="text-xs text-zinc-400">Santo Domingo, DR</span>
               </div>
            </div>
          </div>
          <div className="mt-8">
             <div className="p-3 bg-white/5 rounded-2xl border border-white/5">
                <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-1 text-center">Identity</p>
                <p className="text-white text-xs font-bold text-center">Adaptability • Discipline • Precision</p>
             </div>
          </div>
        </div>

        {/* Languages Card */}
        <div className="md:col-span-4 bento-card p-8 bg-zinc-900/20 border-zinc-800/40 group overflow-hidden relative">
          <div className="absolute -bottom-10 -right-10 opacity-[0.03] group-hover:scale-110 transition-transform duration-1000">
             <Globe size={160} />
          </div>
          <div className="flex justify-between items-start mb-10">
            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Linguistics</span>
            <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-zinc-400">
              <Languages size={14} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-y-6">
            {[
              { label: 'French', val: 'Native' },
              { label: 'Haitian Creole', val: 'Native' },
              { label: 'Spanish', val: 'Fluent' },
              { label: 'English', val: 'Advanced' }
            ].map((lang) => (
              <div key={lang.label}>
                <p className="text-[9px] font-bold text-zinc-600 uppercase tracking-widest mb-1">{lang.label}</p>
                <p className="text-white text-md font-bold">{lang.val}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Skills Card */}
        <div className="md:col-span-4 bento-card p-8 group">
          <div className="flex justify-between items-start mb-8">
            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Technical Arsenal</span>
            <Zap size={16} className="text-zinc-700 group-hover:text-blue-400 transition-colors" />
          </div>
          <div className="grid grid-cols-1 gap-6">
            <div className="flex items-start gap-4">
              <Palette size={18} className="text-purple-500 mt-1" />
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-widest">Graphic Design</h4>
                <p className="text-[10px] text-zinc-500 mt-1">Branding, UI/UX Layouts, Logos</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Smartphone size={18} className="text-blue-500 mt-1" />
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-widest">Mobile OS Specialist</h4>
                <p className="text-[10px] text-zinc-500 mt-1">Software Config, System Unlocking</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Layers size={18} className="text-zinc-500 mt-1" />
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-widest">Tools & CRM</h4>
                <p className="text-[10px] text-zinc-500 mt-1">Adobe Suite, CRM, SEO, Office</p>
              </div>
            </div>
          </div>
        </div>

        {/* WhatsApp Chat Card */}
        <div className="md:col-span-4 bento-card bg-emerald-500/10 border-emerald-500/20 p-8 group cursor-pointer" onClick={() => window.open('https://wa.me/18092506300', '_blank')}>
          <div className="flex flex-col h-full justify-between">
            <div className="flex justify-between items-start">
              <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Instant Reach</span>
              <div className="p-2 bg-emerald-500/20 rounded-full text-emerald-400 group-hover:scale-110 transition-transform">
                <MessageCircle size={18} />
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-1">WhatsApp Me</h3>
              <p className="text-emerald-500/70 text-[10px] font-bold uppercase tracking-widest flex items-center gap-1 group-hover:gap-2 transition-all">
                Direct Line Available <ArrowUpRight size={12} />
              </p>
            </div>
          </div>
        </div>

        {/* Experience Card */}
        <div className="md:col-span-8 bento-card p-10 group">
          <div className="flex justify-between items-start mb-10">
             <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Experience</span>
             <Briefcase size={16} className="text-zinc-700" />
          </div>
          <div className="space-y-12">
            <div className="relative pl-8 border-l border-zinc-800/60 group/item">
              <div className="absolute left-[-4.5px] top-0 w-2 h-2 rounded-full bg-blue-500 group-hover/item:scale-150 transition-transform duration-500"></div>
              <div className="flex flex-col md:flex-row md:justify-between items-baseline gap-2 mb-3">
                <h4 className="text-lg font-bold text-white tracking-tight">Freelance Graphic Designer & Tech Consultant</h4>
                <span className="text-[9px] font-bold text-zinc-500 tracking-[0.2em]">2021 — PRESENT</span>
              </div>
              <ul className="text-zinc-500 text-xs leading-relaxed space-y-2 font-medium">
                <li>• Managed end-to-end creative projects ensuring high client satisfaction and strict deadlines.</li>
                <li>• Provided specialized tech support for mobile devices and software troubleshooting.</li>
                <li>• Developed visual identities and digital solutions for a diverse global client base.</li>
              </ul>
            </div>
            <div className="relative pl-8 border-l border-zinc-800/60 group/item">
              <div className="absolute left-[-4.5px] top-0 w-2 h-2 rounded-full bg-zinc-700 group-hover/item:scale-150 transition-transform duration-500"></div>
              <div className="flex flex-col md:flex-row md:justify-between items-baseline gap-2 mb-3">
                <h4 className="text-lg font-bold text-white tracking-tight">Operational & Technical Support</h4>
                <span className="text-[9px] font-bold text-zinc-500 tracking-[0.2em]">2019 — 2021</span>
              </div>
              <ul className="text-zinc-500 text-xs leading-relaxed space-y-2 font-medium">
                <li>• Technical Problem Solving: Expert assistance in mobile software and digital system configs.</li>
                <li>• Logistics & Efficiency: Strong reliability in high-pressure teamwork environments.</li>
                <li>• Adaptability: Proven ability to master new technical tools and workflows in record time.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Soft Skills Card */}
        <div className="md:col-span-4 bento-card p-8 bg-zinc-900/10 group">
          <div className="flex justify-between items-start mb-8">
            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Interpersonal</span>
            <Brain size={16} className="text-zinc-700 group-hover:text-pink-400 transition-colors" />
          </div>
          <div className="space-y-4">
             {[
               { icon: <Lightbulb size={14} />, label: 'Critical Thinking' },
               { icon: <Headphones size={14} />, label: 'Active Listening' },
               { icon: <Code size={14} />, label: 'Fast Learner' },
               { icon: <Users size={14} />, label: 'Team Collaboration' }
             ].map(skill => (
               <div key={skill.label} className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5">
                 <div className="text-zinc-500">{skill.icon}</div>
                 <span className="text-xs font-semibold text-zinc-300">{skill.label}</span>
               </div>
             ))}
          </div>
        </div>

        {/* Education Card */}
        <div className="md:col-span-4 bento-card p-8 flex flex-col justify-between group">
          <div>
            <div className="flex justify-between items-start mb-8">
              <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Education</span>
              <GraduationCap size={16} className="text-zinc-700" />
            </div>
            <h4 className="text-xl font-bold text-white tracking-tight group-hover:text-blue-400 transition-colors">Bachillerato</h4>
            <p className="text-zinc-500 mt-2 text-xs font-medium uppercase tracking-widest">High School Diploma • 2021</p>
            <p className="text-zinc-600 text-[10px] mt-4 leading-relaxed italic">
              Solid foundation in classical studies, mathematics, and linguistics.
            </p>
          </div>
          <div className="mt-8 pt-6 border-t border-zinc-800/40">
             <div className="flex items-center gap-2 text-zinc-500 text-[9px] font-bold uppercase tracking-widest">
                <MapPin size={12} />
                <span>Santo Domingo, DR</span>
             </div>
          </div>
        </div>

        {/* Contact Minimal Card */}
        <div className="md:col-span-4 bento-card p-8 flex flex-col justify-center gap-6 group">
          <a href="mailto:ecrwork509@gmail.com" className="flex items-center justify-between group/link">
            <div className="flex items-center gap-3">
              <Mail size={16} className="text-zinc-600 group-hover/link:text-white transition-colors" />
              <span className="text-xs font-bold text-zinc-400">Email</span>
            </div>
            <ArrowUpRight size={14} className="text-zinc-700 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
          </a>
          <a href="tel:8092506300" className="flex items-center justify-between group/link">
            <div className="flex items-center gap-3">
              <Phone size={16} className="text-zinc-600 group-hover/link:text-white transition-colors" />
              <span className="text-xs font-bold text-zinc-400">Call</span>
            </div>
            <ArrowUpRight size={14} className="text-zinc-700 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
          </a>
        </div>

        {/* Identity Footer Info */}
        <div className="md:col-span-4 bento-card p-8 bg-white/5 flex items-center justify-center text-center">
           <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.4em]">
             Multilingual • Precise • Disciplined
           </p>
        </div>

      </div>

      {/* Footer Branding */}
      <footer className="mt-24 pb-12 text-center animate-fade-in">
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-zinc-900 to-transparent mb-16"></div>
        <p className="text-5xl md:text-9xl font-black text-white/[0.02] select-none tracking-tighter mb-4 leading-none pointer-events-none">
          ELIE CHRISTOPHER
        </p>
        <div className="flex flex-col md:flex-row justify-center items-center gap-4 text-zinc-600 text-[9px] font-bold uppercase tracking-[0.4em]">
          <span>Based in Dominican Republic 2026</span>
          <span className="hidden md:block text-zinc-800">•</span>
          <span>© All Rights Reserved</span>
        </div>
      </footer>

    </div>
  );
};

export default App;
