"use client";

import { useState } from "react";
import { CheckCircle2, Phone, Mail, MapPin, ArrowRight, UserCircle2, Calendar, ShieldCheck, Zap, Loader2 } from "lucide-react";
import Link from "next/link";
import { ScrollReveal, ScaleReveal } from "@/components/Animations";

export default function BookingPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setIsSuccess(true);
      }
    } catch (error) {
      console.error('Booking error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-32">
      <div className="flex flex-col lg:flex-row gap-20">
        <div className="flex-1 space-y-12">
          <ScrollReveal>
            <div className="space-y-6">
              <p className="text-primary font-bold tracking-widest uppercase text-sm">Contact & Booking</p>
              <h1 className="text-5xl lg:text-7xl font-bold text-secondary leading-[1.1]">
                Book Your <span className="text-primary">Healthy</span> Clean Today.
              </h1>
              <p className="text-lg text-gray-500 leading-relaxed max-w-xl">
                We're here to help you transform your space. Whether you have questions or you're ready to schedule a cleaning, our team is ready to assist you.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-8">
              <ScrollReveal delay={0.1}>
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Phone</p>
                    <p className="text-xl font-bold text-secondary">+1 234 567 8910</p>
                  </div>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={0.2}>
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-orange-100 flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Email</p>
                    <p className="text-xl font-bold text-secondary">hello@healthclean.com</p>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            <ScrollReveal delay={0.3}>
              <div className="bg-primary/5 p-8 rounded-3xl border border-primary/10 space-y-6">
                <h4 className="text-xl font-bold text-secondary">Office Hours</h4>
                <ul className="space-y-4">
                  <li className="flex justify-between text-sm">
                    <span className="text-gray-500 font-medium">Mon - Fri</span>
                    <span className="text-secondary font-bold">8:00 AM - 6:00 PM</span>
                  </li>
                  <li className="flex justify-between text-sm">
                    <span className="text-gray-500 font-medium">Saturday</span>
                    <span className="text-secondary font-bold">9:00 AM - 4:00 PM</span>
                  </li>
                </ul>
                <div className="pt-4 border-t border-primary/10">
                  <Link href="/quote" className="text-primary font-bold flex items-center gap-2 group">
                    Need an estimate? <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>

        <div className="flex-1">
          <ScaleReveal delay={0.4}>
            {isSuccess ? (
            <div className="bg-white rounded-[40px] shadow-2xl border border-gray-100 p-12 text-center space-y-6 animate-in zoom-in-95 duration-500">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-3xl font-bold text-secondary">Request Received!</h3>
              <p className="text-gray-500 leading-relaxed">
                Thank you for choosing HealthClean. Our team will contact you within the next 2 hours to confirm your booking.
              </p>
              <button 
                onClick={() => setIsSuccess(false)}
                className="btn-primary w-full"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <div className="bg-white rounded-[40px] shadow-2xl border border-gray-100 p-8 lg:p-12 space-y-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-[100px] -mr-10 -mt-10" />
              
              <div className="space-y-4 relative">
                <h3 className="text-2xl font-bold text-secondary">Send a Message</h3>
                <p className="text-gray-500 font-medium">Our team will get back to you within 2 hours.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6 relative">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Full Name</label>
                    <div className="relative">
                      <UserCircle2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input 
                        name="name"
                        required
                        type="text" 
                        placeholder="John Doe" 
                        className="w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input 
                        name="email"
                        required
                        type="email" 
                        placeholder="john@example.com" 
                        className="w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Mobile Number</label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input 
                        name="mobileNumber"
                        required
                        type="tel" 
                        placeholder="+1 234 567 8910" 
                        className="w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Service Type</label>
                    <div className="relative">
                      <Zap className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <select name="service" className="w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all appearance-none">
                        <option>Residential</option>
                        <option>Commercial</option>
                        <option>Deep Clean</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Preferred Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input 
                        name="date"
                        required
                        type="date" 
                        className="w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Your Message</label>
                  <textarea 
                    name="message"
                    required
                    rows={4} 
                    placeholder="Tell us about your cleaning needs..." 
                    className="w-full p-6 rounded-2xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                  />
                </div>

                <button 
                  disabled={isSubmitting}
                  className="w-full btn-primary py-5 text-lg font-bold flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>Processing... <Loader2 className="w-5 h-5 animate-spin" /></>
                  ) : (
                    <>Send Message <ArrowRight className="w-5 h-5" /></>
                  )}
                </button>
              </form>
            </div>
          )}
          </ScaleReveal>
        </div>
      </div>
    </div>
  );
}
