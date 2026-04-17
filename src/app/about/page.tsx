import { CheckCircle2, Phone, ArrowRight, Play, HeartPulse, ShieldCheck, Zap, Star } from "lucide-react";
import Link from "next/link";
import { ScrollReveal, ScaleReveal } from "@/components/Animations";

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-32">
      {/* About Section - Inspired by Image 2 */}
      <div className="flex flex-col lg:flex-row items-center gap-20">
        <div className="flex-1 relative">
          <div className="grid grid-cols-2 gap-6 relative z-10">
            <div className="space-y-6">
              <ScrollReveal y={40}>
                <div className="aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl border-8 border-white">
                  <img 
                    src="https://images.unsplash.com/photo-1581578731548-c64695cc6958?auto=format&fit=crop&q=80&w=400" 
                    alt="Professional cleaning"
                    className="w-full h-full object-cover"
                  />
                </div>
              </ScrollReveal>
              <ScrollReveal y={40} delay={0.2}>
                <div className="aspect-square rounded-[40px] overflow-hidden shadow-2xl border-8 border-white relative group">
                  <img 
                    src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=400" 
                    alt="Cleaning products"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-primary/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play className="w-12 h-12 text-white fill-current" />
                  </div>
                </div>
              </ScrollReveal>
            </div>
            <div className="space-y-6 mt-12">
              <ScrollReveal y={40} delay={0.1}>
                <div className="aspect-square rounded-[40px] overflow-hidden shadow-2xl border-8 border-white">
                  <img 
                    src="https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&q=80&w=400" 
                    alt="Team work"
                    className="w-full h-full object-cover"
                  />
                </div>
              </ScrollReveal>
              <ScrollReveal y={40} delay={0.3}>
                <div className="aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl border-8 border-white bg-primary p-8 flex flex-col justify-end text-white">
                  <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center mb-6">
                    <Zap className="w-6 h-6" />
                  </div>
                  <h4 className="text-3xl font-bold">15+ Years</h4>
                  <p className="text-white/70 font-medium">Of Excellence In Quality Service</p>
                </div>
              </ScrollReveal>
            </div>
          </div>
          
          {/* Floating Badge */}
          <ScaleReveal delay={0.5}>
            <div className="absolute -bottom-8 -left-8 z-20 bg-orange-500 p-8 rounded-3xl shadow-xl text-white max-w-[200px]">
              <div className="flex items-center gap-3 mb-2">
                <Star className="w-5 h-5 fill-current" />
                <span className="font-bold">Top Rated</span>
              </div>
              <p className="text-xs font-medium opacity-90">Voted #1 Cleaning Service in 2025</p>
            </div>
          </ScaleReveal>
        </div>

        <div className="flex-1 space-y-10">
          <ScrollReveal>
            <div className="space-y-6">
              <p className="text-primary font-bold tracking-widest uppercase text-sm">About Us</p>
              <h2 className="text-5xl lg:text-7xl font-bold text-secondary leading-tight tracking-tight">
                Our Health-First System <span className="text-primary">Inspires</span> You More.
              </h2>
              <p className="text-lg text-gray-500 leading-relaxed">
                There are many variations of cleaning services available but the majority have suffered alteration in some form by injected harmful chemicals which don't look even slightly healthy, if you are going to use professional help.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <ScrollReveal delay={0.1}>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center shrink-0">
                  <Zap className="w-6 h-6 text-orange-500" />
                </div>
                <div className="space-y-2">
                  <h4 className="font-bold text-secondary text-lg">Expert Cleaners</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">It is a long established fact that our team will deliver results you'll love.</p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-6 h-6 text-primary" />
                </div>
                <div className="space-y-2">
                  <h4 className="font-bold text-secondary text-lg">Trust Hubs</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">Safety is our priority. Every member of our team is vetted and insured.</p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.3}>
            <div className="pt-10 border-t border-gray-100 flex flex-col sm:flex-row items-center gap-8">
              <Link href="/services" className="btn-primary flex items-center gap-2 group">
                Discover More <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full border-2 border-primary flex items-center justify-center text-primary group hover:bg-primary hover:text-white transition-all cursor-pointer">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Call Now</p>
                  <p className="text-xl font-bold text-secondary tracking-tight">+1 234 567 8910</p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Team/Mission Section */}
      <div className="mt-32 bg-gray-50 rounded-[60px] p-12 lg:p-24 overflow-hidden">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto space-y-6 mb-20">
            <p className="text-primary font-bold tracking-widest uppercase text-sm">Our Mission</p>
            <h2 className="text-4xl lg:text-6xl font-bold text-secondary tracking-tight">Why We Started HealthClean</h2>
            <p className="text-lg text-gray-500 leading-relaxed">
              We believe that a clean home is the foundation of a healthy life. Our mission is to provide professional cleaning services that don't compromise on health or environmental standards.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {[
            { label: 'Happy Customers', value: '10k+', icon: Star, color: 'text-orange-500' },
            { label: 'Verified Cleaners', value: '150+', icon: CheckCircle2, color: 'text-primary' },
            { label: 'Services Done', value: '50k+', icon: HeartPulse, color: 'text-red-500' },
            { label: 'Clean Hours', value: '100k+', icon: Zap, color: 'text-blue-500' },
          ].map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 0.1}>
              <div className="text-center space-y-4">
                <div className={`w-16 h-16 mx-auto rounded-2xl bg-white shadow-lg flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-4xl lg:text-5xl font-bold text-secondary tracking-tight">{stat.value}</h4>
                  <p className="text-gray-500 font-bold uppercase tracking-widest text-xs mt-2">{stat.label}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
}
