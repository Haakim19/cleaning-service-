"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Star, Zap, ShieldCheck, HeartPulse, Sparkles, TrendingUp, ClipboardList, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollReveal, ScaleReveal } from "@/components/Animations";

const CAROUSEL_ITEMS = [
  {
    id: 1,
    type: "main",
    title: "Real-time Tracking of Your Home's Health & Cleanliness.",
    description: "Our smart system monitors every cleaning task, providing a live breakdown of sanitized areas and eco-friendly product usage.",
    bg: "bg-primary",
    textColor: "text-white",
  },
  {
    id: 2,
    type: "side",
    title: "Personalized Cleaning Plans Based on Your Lifestyle.",
    bg: "bg-gray-100",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6958?auto=format&fit=crop&q=80&w=400",
    textColor: "text-secondary",
  },
  {
    id: 3,
    type: "side",
    title: "Eco-Friendly Certification & Verified Professional Care.",
    bg: "bg-secondary",
    textColor: "text-white",
    icon: ShieldCheck,
  }
];

export default function Home() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextStep = useCallback(() => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % CAROUSEL_ITEMS.length);
  }, []);

  const prevStep = useCallback(() => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + CAROUSEL_ITEMS.length) % CAROUSEL_ITEMS.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextStep, 5000);
    return () => clearInterval(timer);
  }, [nextStep]);

  return (
    <div className="flex flex-col w-full min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 lg:pt-48 pb-20 overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-24">
            <div className="flex-1 space-y-10 z-10">
              <div className="space-y-6">
                <ScrollReveal y={20}>
                  <p className="text-primary font-bold tracking-widest uppercase text-sm">
                    Health-Focused Cleaning
                  </p>
                </ScrollReveal>
                <ScrollReveal y={20} delay={0.1}>
                  <h1 className="text-5xl lg:text-8xl font-bold text-secondary leading-[1] tracking-tight">
                    A Simplified Way to Start <span className="text-primary">Living</span> Clean.
                  </h1>
                </ScrollReveal>
                <ScrollReveal y={20} delay={0.2}>
                  <p className="text-xl text-gray-500 leading-relaxed max-w-xl">
                    Track your cleaning schedule and maintain a healthier home environment with our eco-friendly solutions. That's it...
                  </p>
                </ScrollReveal>
              </div>

              <ScrollReveal y={20} delay={0.3}>
                <div className="relative max-w-md group">
                  <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                    <span className="text-gray-400 font-medium">Hi Cleaners...</span>
                  </div>
                  <input 
                    type="text" 
                    className="w-full pl-36 pr-14 py-6 rounded-full border border-gray-100 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm group-hover:shadow-md text-lg"
                    placeholder=""
                  />
                  <button className="absolute right-2.5 top-2.5 p-4 bg-primary text-white rounded-full hover:bg-opacity-90 transition-all shadow-lg shadow-primary/20">
                    <ArrowRight className="w-6 h-6" />
                  </button>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.4}>
                <div className="flex flex-wrap items-center gap-4 text-sm font-bold">
                  {['Residential', 'Commercial', 'Deep Clean', '+12 Services'].map((topic, i) => (
                    <span key={topic} className={`px-6 py-2.5 rounded-full border border-gray-100 bg-white shadow-sm text-gray-500 ${i === 3 ? "text-primary" : ""}`}>
                      {topic}
                    </span>
                  ))}
                </div>
              </ScrollReveal>
            </div>

            <div className="flex-1 relative w-full">
              <ScaleReveal>
                <div className="relative z-10 rounded-[60px] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.15)] border-[12px] border-white">
                  <div className="aspect-[4/5] bg-gray-100">
                    <img 
                      src="https://images.unsplash.com/photo-1581578731548-c64695cc6958?auto=format&fit=crop&q=80&w=800" 
                      alt="Cleaning Service" 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  </div>
                </div>
              </ScaleReveal>
              
              <ScrollReveal x={-50} delay={0.5}>
                <div className="absolute top-20 -left-12 lg:-left-20 z-20 bg-white/95 backdrop-blur-md p-6 rounded-[32px] shadow-2xl border border-gray-100 max-w-[260px]">
                <div className="flex items-center justify-between mb-6">
                  <h4 className="font-bold text-secondary">Task Report</h4>
                  <div className="w-6 h-6 flex items-center justify-center text-gray-400">...</div>
                </div>
                <div className="space-y-5">
                  {[
                    { label: 'Living Room', time: '08:00 AM', status: 'Done', color: 'bg-green-100', iconColor: 'text-green-500' },
                    { label: 'Kitchen Deep', time: '01:00 PM', status: 'In Progress', color: 'bg-blue-100', iconColor: 'text-blue-500' },
                    { label: 'Bedroom 1', time: '04:00 PM', status: 'Scheduled', color: 'bg-gray-100', iconColor: 'text-gray-400' },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl ${item.color} flex items-center justify-center`}>
                          <CheckCircle2 className={`w-5 h-5 ${item.iconColor}`} />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-secondary">{item.label}</p>
                          <p className="text-[10px] text-gray-400 font-medium">{item.time}</p>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold text-secondary">{item.status}</span>
                    </div>
                  ))}
                </div>
                </div>
              </ScrollReveal>

              <ScrollReveal y={50} delay={0.6}>
                <div className="absolute -bottom-10 right-10 z-20 bg-primary p-4 rounded-3xl shadow-2xl flex items-center gap-4 text-white border-4 border-white">
                <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center overflow-hidden">
                  <img src="https://i.pravatar.cc/100?img=32" alt="Pro" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="text-sm font-bold">Dr. Emily Carter</p>
                  <p className="text-[10px] opacity-80 font-medium">Verified Professional</p>
                </div>
                <div className="bg-white/20 p-2 rounded-full">
                  <ArrowRight className="w-5 h-5" />
                </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Scrolling Insights Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <ScrollReveal>
              <div className="space-y-4">
                <p className="text-primary font-bold tracking-widest uppercase text-sm flex items-center gap-2">
                  <Sparkles className="w-4 h-4" /> Professional Care Always!
                </p>
                <h2 className="text-4xl lg:text-6xl font-bold text-secondary tracking-tight">
                  Effortless <span className="text-primary">Cleaning Experience</span>,<br />Tailored for You
                </h2>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-3 px-6 py-3 bg-gray-50 rounded-2xl border border-gray-100">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  <p className="text-secondary font-bold text-sm">Data-Driven Insights</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>

        <ScaleReveal>
          <div className="relative h-[500px] lg:h-[650px] w-full flex items-center justify-center overflow-hidden">
          <div className="relative w-full max-w-[1600px] h-full flex items-center justify-center">
            <AnimatePresence mode="popLayout" initial={false} custom={direction}>
              {[-1, 0, 1].map((offset) => {
                const itemIndex = (index + offset + CAROUSEL_ITEMS.length) % CAROUSEL_ITEMS.length;
                const item = CAROUSEL_ITEMS[itemIndex];
                const isCenter = offset === 0;

                return (
                  <motion.div
                    key={`${item.id}-${itemIndex}-${offset}`}
                    custom={direction}
                    initial={{ 
                      opacity: 0, 
                      x: offset === 0 ? (direction > 0 ? 800 : -800) : (offset * 800),
                      scale: 0.8,
                      filter: "blur(10px)"
                    }}
                    animate={{ 
                      opacity: 1, 
                      x: offset * (typeof window !== 'undefined' && window.innerWidth < 1024 ? 340 : 700), 
                      scale: isCenter ? 1 : 0.85,
                      zIndex: isCenter ? 10 : 5,
                      filter: isCenter ? "blur(0px)" : "blur(4px)",
                    }}
                    exit={{ 
                      opacity: 0, 
                      x: offset === 0 ? (direction > 0 ? -800 : 800) : (-offset * 800),
                      scale: 0.8,
                      filter: "blur(10px)"
                    }}
                    transition={{ 
                      type: "spring", 
                      stiffness: 260, 
                      damping: 28,
                      opacity: { duration: 0.4 }
                    }}
                    className={`absolute h-[450px] lg:h-[580px] w-[90%] md:w-[650px] lg:w-[900px] rounded-[60px] shadow-[0_40px_80px_-15px_rgba(0,0,0,0.15)] overflow-hidden ${item.bg} ${item.textColor} p-8 lg:p-20 flex flex-col justify-between`}
                  >
                    {item.type === "main" ? (
                      <>
                        <div className="space-y-10">
                          <h3 className="text-3xl lg:text-5xl font-bold leading-[1.1] tracking-tight max-w-2xl">
                            {item.title}
                          </h3>
                          <div className="flex flex-wrap gap-6">
                            <div className="bg-white/10 backdrop-blur-xl p-8 rounded-[40px] border border-white/20 flex-1 min-w-[240px] shadow-inner">
                              <div className="flex items-center justify-between mb-6">
                                <span className="text-xs font-bold uppercase tracking-[0.2em] opacity-60">Cleanliness Index</span>
                                <div className="w-3 h-3 rounded-full bg-orange-400 animate-pulse" />
                              </div>
                              <div className="space-y-4">
                                {[0.85, 0.92, 0.78].map((progress, i) => (
                                  <div key={i} className="space-y-2">
                                    <div className="flex justify-between text-[10px] font-bold opacity-60 uppercase">
                                      <span>{['Sanitized', 'Air Quality', 'Eco-Products'][i]}</span>
                                      <span>{Math.round(progress * 100)}%</span>
                                    </div>
                                    <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                                      <motion.div 
                                        initial={{ width: 0 }}
                                        animate={{ width: `${progress * 100}%` }}
                                        transition={{ duration: 1.5, delay: 0.5 }}
                                        className="h-full bg-white/60" 
                                      />
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                            <div className="bg-white/10 backdrop-blur-xl p-8 rounded-[40px] border border-white/20 w-[180px] shadow-inner flex flex-col justify-center items-center text-center">
                              <ShieldCheck className="w-10 h-10 mb-4 text-orange-400" />
                              <p className="text-3xl font-bold tracking-tight">100%</p>
                              <p className="text-[10px] opacity-60 font-bold uppercase tracking-wider">Eco-Safe</p>
                            </div>
                          </div>
                        </div>
                        <p className="text-xl opacity-80 max-w-2xl leading-relaxed font-medium">
                          {item.description}
                        </p>
                      </>
                    ) : (
                      <div className="relative h-full w-full flex flex-col justify-end">
                        {item.image && (
                          <>
                            <img src={item.image} alt="" className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                          </>
                        )}
                        <div className="relative z-10 p-4">
                          {item.icon && (
                            <div className="w-24 h-24 rounded-[32px] bg-white/15 backdrop-blur-2xl flex items-center justify-center mb-10 border border-white/20 shadow-2xl">
                              <item.icon className="w-12 h-12 text-primary" />
                            </div>
                          )}
                          <h3 className="text-3xl lg:text-5xl font-bold leading-tight tracking-tight">
                            {item.title}
                          </h3>
                        </div>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
        </ScaleReveal>

        {/* Scroll indicators */}
        <div className="flex justify-center items-center gap-4 mt-12">
          <div className="flex gap-2 p-2 bg-gray-100 rounded-full">
            {CAROUSEL_ITEMS.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`transition-all duration-500 rounded-full ${
                  index === i ? "w-10 h-3 bg-primary shadow-lg shadow-primary/20" : "w-3 h-3 bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary font-bold text-xs">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            0{index + 1} / 0{CAROUSEL_ITEMS.length}
          </div>
        </div>
      </section>

      {/* Tracking Info Section - Optimized for both Desktop and Mobile */}
      <section className="py-24 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
            <div className="flex-1 space-y-8 text-center lg:text-left">
              <ScrollReveal>
                <div className="space-y-4">
                  <p className="text-primary font-bold tracking-widest uppercase text-sm">Smart Services</p>
                  <h2 className="text-4xl lg:text-6xl font-bold text-secondary leading-tight tracking-tight">
                    Effortless Cleaning <span className="text-primary">Tracking</span>,<br />Tailored for You
                  </h2>
                  <p className="text-lg text-gray-500 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                    Keep an eye on schedules, tasks, and cleaning status in a snap—no fuss, no guessing. We manage everything while you enjoy your time.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.1}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    'Real-time updates',
                    'Custom cleaning checklists',
                    'Flexible scheduling',
                    'Instant support'
                  ].map((text, i) => (
                    <div key={i} className="flex items-center gap-3 text-secondary font-bold">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                        <CheckCircle2 className="w-4 h-4 text-primary" />
                      </div>
                      <span>{text}</span>
                    </div>
                  ))}
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.2}>
                <div className="pt-4">
                  <Link href="/services" className="btn-primary py-5 px-10 inline-flex items-center gap-3 text-lg font-bold shadow-2xl shadow-primary/20">
                    Explore Services <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </ScrollReveal>
            </div>

            <div className="flex-1 w-full flex flex-col sm:flex-row gap-6 lg:gap-8">
              {/* Column 1 */}
              <div className="flex-1 space-y-6 lg:space-y-8">
                {[
                  { label: 'Fast Response', desc: 'Book and get a cleaner in as little as 2 hours.', icon: Zap, color: 'text-orange-500', bg: 'bg-orange-50', delay: 0.3 },
                  { label: 'Eco-Friendly', desc: 'Sustainable products for a healthier home environment.', icon: ShieldCheck, color: 'text-green-500', bg: 'bg-green-50', delay: 0.4 },
                ].map((item, i) => (
                  <ScrollReveal key={i} delay={item.delay} y={20}>
                    <div className="bg-white p-8 lg:p-10 rounded-[32px] border border-gray-100 shadow-sm hover:shadow-xl transition-all group h-full">
                      <div className={`w-14 h-14 rounded-2xl ${item.bg} flex items-center justify-center mb-6`}>
                        <item.icon className={`w-7 h-7 ${item.color}`} />
                      </div>
                      <div className="space-y-3">
                        <h4 className="text-xl lg:text-2xl font-bold text-secondary">{item.label}</h4>
                        <p className="text-gray-400 text-sm lg:text-base leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>

              {/* Column 2 - Offset down */}
              <div className="flex-1 space-y-6 lg:space-y-8 lg:mt-16">
                {[
                  { label: 'Premium Quality', desc: 'Our 50-point checklist ensures nothing is missed.', icon: CheckCircle2, color: 'text-blue-500', bg: 'bg-blue-50', delay: 0.5 },
                  { label: 'Highly Rated', desc: 'Join 10,000+ happy families in our community.', icon: Star, color: 'text-purple-500', bg: 'bg-purple-50', delay: 0.6 },
                ].map((item, i) => (
                  <ScrollReveal key={i} delay={item.delay} y={20}>
                    <div className="bg-white p-8 lg:p-10 rounded-[32px] border border-gray-100 shadow-sm hover:shadow-xl transition-all group h-full">
                      <div className={`w-14 h-14 rounded-2xl ${item.bg} flex items-center justify-center mb-6`}>
                        <item.icon className={`w-7 h-7 ${item.color}`} />
                      </div>
                      <div className="space-y-3">
                        <h4 className="text-xl lg:text-2xl font-bold text-secondary">{item.label}</h4>
                        <p className="text-gray-400 text-sm lg:text-base leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
