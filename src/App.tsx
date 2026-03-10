import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone, Mail, MapPin, ArrowRight, CheckCircle, Paintbrush, Ruler, Hammer, Droplets, Loader2, User } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { motion, AnimatePresence } from 'motion/react';

gsap.registerPlugin(ScrollTrigger);

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function App() {
  const mainRef = useRef<HTMLDivElement>(null);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Navbar morphing
      ScrollTrigger.create({
        start: 'top -50',
        end: 99999,
        toggleClass: { className: 'nav-scrolled', targets: '.nav-container' },
      });

      // Hero animations
      gsap.fromTo(
        '.hero-text',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.08, ease: 'power3.out', delay: 0.2 }
      );
      
      gsap.fromTo(
        '.hero-form-container',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.5 }
      );

      // Philosophy reveal
      gsap.fromTo(
        '.phil-text',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.philosophy-section',
            start: 'top 70%',
          },
        }
      );

      // Protocol Stacking
      const protocolCards = gsap.utils.toArray('.protocol-card') as HTMLElement[];
      protocolCards.forEach((card, i) => {
        if (i < protocolCards.length - 1) {
          gsap.to(card, {
            scale: 0.9,
            opacity: 0.5,
            filter: 'blur(10px)',
            scrollTrigger: {
              trigger: protocolCards[i + 1],
              start: 'top bottom',
              end: 'top top',
              scrub: true,
            },
          });
        }
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={mainRef} className="bg-[#F8FAFC] text-[#0F172A] font-sans selection:bg-[#D97706] selection:text-white">
      {/* NAVBAR */}
      <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-5xl">
        <nav className="nav-container flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 rounded-[2rem] transition-all duration-500 bg-transparent text-white border border-transparent [&.nav-scrolled]:bg-[#F8FAFC]/90 [&.nav-scrolled]:backdrop-blur-xl [&.nav-scrolled]:text-[#0F172A] [&.nav-scrolled]:border-slate-200 [&.nav-scrolled]:shadow-lg">
          <a href="#" onClick={(e) => handleSmoothScroll(e, 'body')} className="flex items-center bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-xl shadow-sm hover:scale-105 transition-transform">
            <img 
              src="/logo.png" 
              alt="JN Värmdö Måleri" 
              className="h-6 sm:h-7 md:h-8 object-contain"
            />
          </a>
          <div className="hidden md:flex space-x-8 text-sm font-medium">
            <a href="#tjanster" onClick={(e) => handleSmoothScroll(e, '#tjanster')} className="hover:-translate-y-[1px] transition-transform">Tjänster</a>
            <a href="#process" onClick={(e) => handleSmoothScroll(e, '#process')} className="hover:-translate-y-[1px] transition-transform">Process</a>
            <a href="#galleri" onClick={(e) => handleSmoothScroll(e, '#galleri')} className="hover:-translate-y-[1px] transition-transform">Galleri</a>
          </div>
          <a href="#kontakt" onClick={(e) => handleSmoothScroll(e, '#kontakt')} className="btn-magnetic bg-[#D97706] text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-md hidden sm:block">
            <span className="btn-content">Få Offert</span>
          </a>
        </nav>
      </div>

      {/* HERO SECTION */}
      <section className="relative min-h-[100dvh] flex items-center pt-24 pb-12 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1562259949-e8e7689d7828?q=80&w=2071&auto=format&fit=crop"
            alt="Målare arbetar"
            loading="lazy"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/85 to-[#0F172A]/40"></div>
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center justify-between gap-12 pt-20 pb-12">
          <div className="text-white w-full lg:w-1/2 flex flex-col justify-center text-center lg:text-left mt-8 lg:mt-0 relative">
            <h1 className="hero-text text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-2">
              Förvandlar ditt hem med
            </h1>
            <div className="hero-text font-serif italic text-4xl sm:text-5xl md:text-7xl lg:text-8xl leading-none text-[#D97706] mb-4 sm:mb-6 md:mb-8 relative z-10">
              Svensk<br />hantverkskvalitet.
            </div>
            <p className="hero-text text-sm sm:text-base md:text-lg lg:text-xl text-slate-300 max-w-lg mx-auto lg:mx-0 mb-8 font-light relative z-10 px-4 sm:px-0">
              Komplett målarfirma från Värmdö Nacka. Allt inom måleri, tapetsering och renovering med 100% nöjd-kund-garanti.
            </p>
          </div>

          {/* CTA FORM in Hero */}
          <div className="hero-form-container w-full lg:w-1/2 flex justify-center lg:justify-end relative z-20">
            <MultiStepForm />
          </div>
        </div>
      </section>

      {/* FEATURES - Interactive Functional Artifacts */}
      <section id="tjanster" className="py-24 md:py-32 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1: Diagnostic Shuffler (Tjänster) */}
          <div className="bg-white border border-slate-200 rounded-[2rem] p-6 xl:p-8 shadow-sm hover:shadow-xl transition-shadow flex flex-col h-[400px]">
            <h3 className="text-xl font-bold mb-2">Komplett Måleri</h3>
            <p className="text-slate-500 text-sm mb-8">Vi hanterar alla typer av ytor och projekt.</p>
            <div className="relative flex-1 flex items-center justify-center">
              <Shuffler />
            </div>
          </div>

          {/* Card 2: Telemetry Typewriter (Kvalitet) */}
          <div className="bg-[#0F172A] text-white border border-slate-800 rounded-[2rem] p-6 xl:p-8 shadow-xl flex flex-col h-[400px]">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-xl font-bold">Kvalitetsgaranti</h3>
              <div className="flex items-center space-x-2 text-xs font-mono text-[#D97706]">
                <div className="w-2 h-2 rounded-full bg-[#D97706] animate-pulse"></div>
              </div>
            </div>
            <p className="text-slate-400 text-sm mb-8">Trygghet i varje penseldrag.</p>
            <div className="flex-1 bg-black/50 rounded-xl p-4 xl:p-6 font-mono text-xs xl:text-sm text-green-400 overflow-hidden relative">
              <Typewriter />
            </div>
          </div>

          {/* Card 3: Color Palette (Färgsättning) */}
          <div className="bg-[#0F172A] text-white border border-slate-800 rounded-[2rem] p-6 xl:p-8 shadow-xl flex flex-col h-[400px]">
            <h3 className="text-xl font-bold mb-2">Färgsättning</h3>
            <p className="text-slate-400 text-sm mb-8">Vi hjälper dig hitta helt rätt nyans.</p>
            <div className="flex-1 relative bg-black/50 rounded-xl border border-slate-800 overflow-hidden flex items-center justify-center p-3">
              <ColorPalette />
            </div>
          </div>

          {/* Card 4: Cursor Protocol Scheduler (Enkel Process) */}
          <div className="bg-white border border-slate-200 rounded-[2rem] p-6 xl:p-8 shadow-sm hover:shadow-xl transition-shadow flex flex-col h-[400px]">
            <h3 className="text-xl font-bold mb-2">Smidig Process</h3>
            <p className="text-slate-500 text-sm mb-8">Boka en tid för besiktning.</p>
            <div className="flex-1 relative bg-slate-50 rounded-xl border border-slate-100 overflow-hidden flex items-center justify-center">
              <Scheduler />
            </div>
          </div>
        </div>
      </section>

      {/* PHILOSOPHY - The Manifesto */}
      <section className="philosophy-section relative py-32 md:py-40 bg-[#0F172A] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img 
            src="https://images.unsplash.com/photo-1560440021-33f9b867899d?q=80&w=2059&auto=format&fit=crop" 
            alt="Texture" 
            loading="lazy"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <p className="phil-text text-lg md:text-2xl text-slate-400 mb-6 md:mb-8 font-light">
            De flesta målarfirmor fokuserar på: att bli klara snabbt.
          </p>
          <h2 className="phil-text font-serif italic text-4xl md:text-7xl lg:text-8xl leading-tight">
            Vi fokuserar på: <br />
            <span className="text-[#D97706]">Hållbart resultat.</span>
          </h2>
        </div>
      </section>

      {/* PROTOCOL - Sticky Stacking Archive */}
      <section id="process" className="py-24 md:py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 md:mb-20">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Vår Arbetsprocess</h2>
            <p className="text-slate-500">Från första kontakt till färdigt resultat.</p>
          </div>

          <div className="space-y-16 md:space-y-24">
            {/* Step 1 */}
            <div className="protocol-card sticky top-24 md:top-32 bg-white border border-slate-200 rounded-[2rem] md:rounded-[3rem] p-8 md:p-12 shadow-2xl flex flex-col md:flex-row gap-8 md:gap-12 items-center min-h-[350px] md:min-h-[400px]">
              <div className="flex-1 text-center md:text-left">
                <div className="font-mono text-[#D97706] text-xl mb-4">01</div>
                <h3 className="text-2xl md:text-3xl font-bold mb-4">Kontakt & Offert</h3>
                <p className="text-slate-600 text-base md:text-lg">Vi besöker dig för att gå igenom dina behov och förutsättningar. Därefter får du ett tydligt och kostnadsfritt förslag.</p>
              </div>
              <div className="w-full md:w-1/2 aspect-square bg-slate-50 rounded-[1.5rem] md:rounded-[2rem] flex items-center justify-center relative overflow-hidden">
                <div className="w-24 h-24 md:w-32 md:h-32 border-4 border-[#D97706] rounded-full animate-[spin_10s_linear_infinite] border-t-transparent"></div>
                <div className="absolute w-16 h-16 md:w-24 md:h-24 border-4 border-slate-300 rounded-full animate-[spin_7s_linear_infinite_reverse] border-b-transparent"></div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="protocol-card sticky top-24 md:top-32 bg-[#F8FAFC] border border-slate-200 rounded-[2rem] md:rounded-[3rem] p-8 md:p-12 shadow-2xl flex flex-col md:flex-row gap-8 md:gap-12 items-center min-h-[350px] md:min-h-[400px]">
              <div className="flex-1 text-center md:text-left">
                <div className="font-mono text-[#D97706] text-xl mb-4">02</div>
                <h3 className="text-2xl md:text-3xl font-bold mb-4">Utförande</h3>
                <p className="text-slate-600 text-base md:text-lg">Våra erfarna målare och snickare utför arbetet med högsta precision, kvalitetsmaterial och respekt för ditt hem.</p>
              </div>
              <div className="w-full md:w-1/2 aspect-square bg-slate-100 rounded-[1.5rem] md:rounded-[2rem] flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 flex flex-col justify-between py-8 px-4 opacity-20">
                  {[...Array(8)].map((_, i) => (
                    <div key={i} className="h-px w-full bg-slate-400"></div>
                  ))}
                </div>
                <div className="absolute top-0 bottom-0 w-1 bg-[#D97706] shadow-[0_0_15px_#D97706] animate-[scan_3s_ease-in-out_infinite_alternate] left-0"></div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="protocol-card sticky top-24 md:top-32 bg-[#0F172A] text-white border border-slate-800 rounded-[2rem] md:rounded-[3rem] p-8 md:p-12 shadow-2xl flex flex-col md:flex-row gap-8 md:gap-12 items-center min-h-[350px] md:min-h-[400px]">
              <div className="flex-1 text-center md:text-left">
                <div className="font-mono text-[#D97706] text-xl mb-4">03</div>
                <h3 className="text-2xl md:text-3xl font-bold mb-4">Besiktning</h3>
                <p className="text-slate-400 text-base md:text-lg">Vi avslutar alltid med en gemensam genomgång för att säkerställa att du är 100% nöjd med resultatet.</p>
              </div>
              <div className="w-full md:w-1/2 aspect-square bg-black/50 rounded-[1.5rem] md:rounded-[2rem] flex items-center justify-center relative overflow-hidden">
                <svg viewBox="0 0 100 100" className="w-full h-full stroke-[#D97706] stroke-2 fill-none">
                  <path d="M 0 50 L 30 50 L 40 20 L 60 80 L 70 50 L 100 50" className="animate-[dash_2s_linear_infinite]" strokeDasharray="200" strokeDashoffset="200" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section id="galleri" className="py-24 md:py-32 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Vårt Arbete</h2>
          <p className="text-slate-500">Ett urval av våra senaste projekt.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2070&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1502672260266-1c1c24240f57?q=80&w=2000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1604014237800-1c9102c219da?q=80&w=2070&auto=format&fit=crop"
          ].map((src, i) => (
            <div key={i} className="aspect-square rounded-2xl overflow-hidden bg-slate-100">
              <img 
                src={src} 
                alt={`Galleri bild ${i + 1}`} 
                loading="lazy"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer id="kontakt" className="bg-[#0F172A] text-white rounded-t-[3rem] md:rounded-t-[4rem] pt-20 md:pt-24 pb-12 px-6 mt-12 md:mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="lg:col-span-2">
              <div className="bg-white/90 backdrop-blur-sm px-4 py-3 rounded-2xl inline-block mb-6 shadow-sm">
                <img 
                  src="/logo.png" 
                  alt="JN Värmdö Måleri" 
                  className="h-8 sm:h-10 object-contain"
                />
              </div>
              <p className="text-slate-400 max-w-sm mb-8">Komplett målarfirma från Värmdö Nacka. Allt inom måleri, tapetsering och renovering.</p>
              <div className="flex items-center space-x-3 bg-white/5 w-fit px-4 py-2 rounded-full border border-white/10">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <span className="font-mono text-sm text-slate-300">Öppet för nya uppdrag</span>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-6">Kontakt</h4>
              <ul className="space-y-4 text-slate-400">
                <li className="flex items-center"><Phone className="w-5 h-5 mr-3 text-[#D97706]" /> <a href="tel:0704613055" className="hover:text-white transition-colors">070-461 30 55</a></li>
                <li className="flex items-center"><Mail className="w-5 h-5 mr-3 text-[#D97706]" /> <a href="mailto:jnmalerivarmdo@gmail.com" className="hover:text-white transition-colors break-all">jnmalerivarmdo@gmail.com</a></li>
                <li className="flex items-start"><MapPin className="w-5 h-5 mr-3 text-[#D97706] shrink-0 mt-1" /> <span>Kocktorpsvägen 57<br/>132 43 Saltsjö-boo</span></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6">Företag</h4>
              <ul className="space-y-4 text-slate-400">
                <li>Org.nr: 559046-7675</li>
                <li>Kontakt: Johan Nothén</li>
                <li><a href="#" className="hover:text-white transition-colors">Integritetspolicy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500 gap-4">
            <p className="text-center md:text-left">&copy; {new Date().getFullYear()} JN Värmdö Måleri & Entreprenad AB.</p>
            <p>Designad med precision.</p>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes scan {
          0% { transform: translateX(0); }
          100% { transform: translateX(100%); left: auto; right: 0; }
        }
        @keyframes dash {
          to { stroke-dashoffset: 0; }
        }
      `}</style>
    </div>
  );
}

// --- Multi-Step Form Component ---

function MultiStepForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ service: '', description: '', name: '', phone: '', address: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const nextStep = () => setStep(s => Math.min(s + 1, 4));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simulate network request
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    nextStep();
  };

  return (
    <div className="w-full max-w-md mx-auto lg:mx-0 bg-white/10 backdrop-blur-2xl border border-white/20 p-5 sm:p-6 md:p-8 rounded-[1.5rem] sm:rounded-[2rem] shadow-2xl relative overflow-hidden">
      {/* Progress Bar */}
      <div className="flex gap-2 mb-6">
        {[1, 2, 3].map(i => (
          <div key={i} className={cn("h-1.5 flex-1 rounded-full transition-colors duration-300", step >= i ? 'bg-[#D97706]' : 'bg-white/20')} />
        ))}
      </div>
      
      <div className="min-h-[280px] flex flex-col">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div key="step1" initial={{opacity:0, x:20}} animate={{opacity:1, x:0}} exit={{opacity:0, x:-20}} transition={{duration: 0.2}} className="flex-1 flex flex-col">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">Vad behöver du hjälp med?</h3>
              <p className="text-slate-300 text-sm mb-4 sm:mb-6">Välj den tjänst som passar bäst.</p>
              <div className="grid grid-cols-2 gap-2 sm:gap-3 flex-1">
                {[
                  { id: 'Måleri', icon: Paintbrush },
                  { id: 'Tapetsering', icon: Ruler },
                  { id: 'Renovering', icon: Hammer },
                  { id: 'Fasadtvätt', icon: Droplets }
                ].map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <motion.button
                      key={s.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 + 0.1 }}
                      onClick={() => { 
                        setFormData({...formData, service: s.id}); 
                        setTimeout(nextStep, 350); 
                      }}
                      className={cn(
                        "p-3 sm:p-4 rounded-xl border transition-all duration-300 flex flex-col items-center justify-center text-center gap-2 sm:gap-3 group", 
                        formData.service === s.id 
                          ? 'bg-[#D97706] border-[#D97706] text-white ring-2 ring-[#D97706] ring-offset-2 ring-offset-slate-900 scale-100 sm:scale-[1.02] shadow-lg shadow-[#D97706]/20' 
                          : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:scale-100 sm:hover:scale-[1.02]'
                      )}
                    >
                      <Icon className={cn("w-6 h-6 transition-transform duration-300 group-hover:scale-110", formData.service === s.id ? "text-white" : "text-[#D97706]")} />
                      <span className="text-sm font-medium">{s.id}</span>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}
          {step === 2 && (
            <motion.div key="step2" initial={{opacity:0, x:20}} animate={{opacity:1, x:0}} exit={{opacity:0, x:-20}} transition={{duration: 0.2}} className="flex-1 flex flex-col">
              <h3 className="text-2xl font-bold text-white mb-2">Beskriv projektet</h3>
              <p className="text-slate-300 text-sm mb-6">Berätta lite kort om vad som ska göras.</p>
              <textarea rows={4} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}
                placeholder="T.ex. målning av 3 rum och kök, ca 75 kvm..."
                className="w-full flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D97706] resize-none mb-6" />
              <div className="flex gap-3 mt-auto">
                <button onClick={prevStep} className="px-6 py-3 rounded-xl bg-white/5 text-white hover:bg-white/10 transition-all font-medium">Tillbaka</button>
                <button onClick={nextStep} disabled={!formData.description.trim()} className="flex-1 py-3 bg-[#D97706] text-white font-bold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center">
                  Nästa <ArrowRight className="ml-2 w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
          {step === 3 && (
            <motion.div key="step3" initial={{opacity:0, x:20}} animate={{opacity:1, x:0}} exit={{opacity:0, x:-20}} transition={{duration: 0.2}} className="flex-1 flex flex-col">
              <h3 className="text-2xl font-bold text-white mb-2">Dina uppgifter</h3>
              <p className="text-slate-300 text-sm mb-6">Så att vi kan återkomma med ett förslag.</p>
              <div className="space-y-3 mb-6 flex-1">
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input type="text" placeholder="Namn *" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D97706] transition-all" />
                </div>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input type="tel" placeholder="Telefon *" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D97706] transition-all" />
                </div>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input type="text" placeholder="Adress & Ort *" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D97706] transition-all" />
                </div>
              </div>
              <div className="flex gap-3 mt-auto">
                <button onClick={prevStep} disabled={isSubmitting} className="px-6 py-3 rounded-xl bg-white/5 text-white hover:bg-white/10 transition-all font-medium disabled:opacity-50">Tillbaka</button>
                <button onClick={handleSubmit} disabled={!formData.name.trim() || !formData.phone.trim() || !formData.address.trim() || isSubmitting} className="flex-1 py-3 bg-[#D97706] text-white font-bold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center">
                  {isSubmitting ? (
                    <>Skickar <Loader2 className="ml-2 w-4 h-4 animate-spin" /></>
                  ) : (
                    <>Skicka <CheckCircle className="ml-2 w-4 h-4" /></>
                  )}
                </button>
              </div>
            </motion.div>
          )}
          {step === 4 && (
            <motion.div key="step4" initial={{opacity:0, scale:0.95}} animate={{opacity:1, scale:1}} transition={{duration: 0.3}} className="flex-1 flex flex-col items-center justify-center text-center py-8">
              <div className="w-16 h-16 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mb-6">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Tack för din förfrågan!</h3>
              <p className="text-slate-300">Vi har mottagit dina uppgifter och återkommer till dig så snart som möjligt med ett kostnadsfritt förslag.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// --- Micro-UI Components ---

function Shuffler() {
  const [items, setItems] = useState([
    { id: 1, title: 'Invändigt Måleri', icon: Paintbrush, color: 'bg-[#0F172A] text-white' },
    { id: 2, title: 'Tapetsering', icon: Ruler, color: 'bg-[#D97706] text-white' },
    { id: 3, title: 'Fasadtvätt', icon: Droplets, color: 'bg-stone-200 text-stone-700' },
    { id: 4, title: 'Snickeri', icon: Hammer, color: 'bg-slate-200 text-slate-700' },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setItems(prev => {
        const newItems = [...prev];
        const last = newItems.pop();
        if (last) newItems.unshift(last);
        return newItems;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-[220px] flex justify-center perspective-[1000px]">
      {items.map((item, index) => {
        const Icon = item.icon;
        const isFront = index === 0;
        const yOffset = index * 22;
        const scale = 1 - index * 0.05;
        const opacity = 1 - index * 0.25;
        const zIndex = 10 - index;
        const rotation = index === 0 ? 0 : (index % 2 === 0 ? 4 : -4);

        return (
          <div
            key={item.id}
            className={cn(
              "absolute w-full max-w-[240px] bg-white border rounded-2xl p-5 shadow-xl flex items-center space-x-4 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] origin-top",
              isFront ? "border-slate-200 shadow-2xl" : "border-slate-100"
            )}
            style={{
              transform: `translateY(${yOffset}px) scale(${scale}) rotate(${rotation}deg)`,
              opacity: opacity,
              zIndex: zIndex,
            }}
          >
            <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center shadow-inner", item.color)}>
              <Icon className="w-6 h-6" />
            </div>
            <span className="font-bold text-slate-800 text-lg">{item.title}</span>
          </div>
        );
      })}
    </div>
  );
}

function Typewriter() {
  const [text, setText] = useState('');
  const fullText = "> Kontrollerar certifikat...\n> Länets Entreprenör 2023: OK\n> 100% Nöjd kund-garanti: OK\n> Ansvarsförsäkring: OK\n> Redo för nya projekt.";
  
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) {
        clearInterval(interval);
        setTimeout(() => {
          i = 0;
          setText('');
        }, 5000); // Reset after 5s
      }
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="whitespace-pre-wrap">
      {text}
      <span className="animate-pulse inline-block w-2 h-4 bg-[#D97706] ml-1 align-middle"></span>
    </div>
  );
}

function Scheduler() {
  const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const [activeCell, setActiveCell] = useState<number | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: 100, y: 100 });
  const [isClicking, setIsClicking] = useState(false);

  useEffect(() => {
    const sequence = async () => {
      while (true) {
        // Move to a cell
        const targetCell = Math.floor(Math.random() * 14) + 7; // Pick a random day in week 2/3
        const row = Math.floor(targetCell / 7);
        const col = targetCell % 7;
        
        setCursorPos({ x: col * 32 + 16, y: row * 32 + 16 });
        await new Promise(r => setTimeout(r, 1000));
        
        // Click
        setIsClicking(true);
        setActiveCell(targetCell);
        await new Promise(r => setTimeout(r, 300));
        setIsClicking(false);
        
        // Move to save
        setCursorPos({ x: 100, y: 160 });
        await new Promise(r => setTimeout(r, 1000));
        
        // Reset
        setActiveCell(null);
        setCursorPos({ x: 200, y: 200 });
        await new Promise(r => setTimeout(r, 1000));
      }
    };
    sequence();
  }, []);

  return (
    <div className="w-full max-w-[240px] relative">
      <div className="grid grid-cols-7 gap-1 mb-2">
        {days.map((d, i) => (
          <div key={i} className="text-center text-xs font-mono text-slate-400">{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1 relative">
        {[...Array(21)].map((_, i) => (
          <div 
            key={i} 
            className={cn(
              "aspect-square rounded-md border transition-colors duration-300",
              activeCell === i ? "bg-[#D97706] border-[#D97706]" : "bg-white border-slate-200"
            )}
          ></div>
        ))}
        
        {/* Animated Cursor */}
        <div 
          className="absolute w-4 h-4 transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] z-10 pointer-events-none"
          style={{ 
            transform: `translate(${cursorPos.x}px, ${cursorPos.y}px) scale(${isClicking ? 0.8 : 1})`
          }}
        >
          <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-slate-800 drop-shadow-md" stroke="currentColor" strokeWidth="2">
            <path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z" fill="currentColor" />
          </svg>
        </div>
      </div>
      <div className="mt-4 flex justify-center">
        <div className={cn(
          "px-4 py-1.5 rounded-full text-xs font-bold transition-colors duration-300",
          activeCell !== null ? "bg-[#D97706] text-white" : "bg-slate-200 text-slate-400"
        )}>
          Boka Tid
        </div>
      </div>
    </div>
  );
}

function ColorPalette() {
  const colors = [
    { bg: 'bg-slate-100', hex: '#F1F5F9', name: 'Snö' },
    { bg: 'bg-stone-300', hex: '#D6D3D1', name: 'Kalk' },
    { bg: 'bg-[#D97706]', hex: '#D97706', name: 'Ockra' },
    { bg: 'bg-slate-800', hex: '#1E293B', name: 'Midnatt' },
  ];
  const [activeIndex, setActiveIndex] = useState(2);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % colors.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full flex gap-2">
      {colors.map((color, i) => (
        <div 
          key={i}
          className={cn(
            "rounded-lg transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] relative overflow-hidden group",
            color.bg,
            activeIndex === i ? "flex-[3]" : "flex-[1]"
          )}
        >
          <div className={cn(
            "absolute bottom-4 left-0 w-full text-center transition-opacity duration-500",
            activeIndex === i ? "opacity-100" : "opacity-0"
          )}>
            <div className={cn(
              "text-xs font-bold mb-1",
              i === 0 || i === 1 ? "text-slate-800" : "text-white"
            )}>{color.name}</div>
            <div className={cn(
              "text-[10px] font-mono",
              i === 0 || i === 1 ? "text-slate-500" : "text-white/70"
            )}>{color.hex}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

