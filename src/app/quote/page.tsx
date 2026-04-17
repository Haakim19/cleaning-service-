"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Calculator, ArrowRight, Home, Building2, Sparkles, MoveHorizontal } from "lucide-react";
import { ScrollReveal, ScaleReveal } from "@/components/Animations";

const SERVICE_TYPES = [
  { id: 'residential', label: 'Residential', icon: Home, basePrice: 80 },
  { id: 'commercial', label: 'Commercial', icon: Building2, basePrice: 150 },
  { id: 'deep-clean', label: 'Deep Clean', icon: Sparkles, basePrice: 120 },
  { id: 'move-out', label: 'Move Out', icon: MoveHorizontal, basePrice: 200 },
];

const FREQUENCIES = [
  { id: 'one-time', label: 'One-time', multiplier: 1 },
  { id: 'weekly', label: 'Weekly', multiplier: 0.8 },
  { id: 'bi-weekly', label: 'Bi-weekly', multiplier: 0.85 },
  { id: 'monthly', label: 'Monthly', multiplier: 0.9 },
];

export default function QuotePage() {
  const [selectedType, setSelectedType] = useState(SERVICE_TYPES[0]);
  const [areaSize, setAreaSize] = useState(2500);
  const [selectedFrequency, setSelectedFrequency] = useState(FREQUENCIES[0]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const calculateTotal = () => {
    const sizeMultiplier = areaSize / 1000;
    const total = selectedType.basePrice * sizeMultiplier * selectedFrequency.multiplier;
    return total.toFixed(2);
  };

  const handleBookNow = async () => {
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: selectedType.label,
          size: areaSize,
          frequency: selectedFrequency.label,
          total: calculateTotal(),
        }),
      });

      if (response.ok) {
        setIsSuccess(true);
      }
    } catch (error) {
      console.error('Quote error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-32">
      <div className="flex flex-col lg:flex-row gap-20">
        <div className="flex-1 space-y-10">
          <ScrollReveal>
            <div className="space-y-6">
              <p className="text-primary font-bold tracking-widest uppercase text-sm">Instant Pricing</p>
              <h1 className="text-5xl lg:text-7xl font-bold text-secondary leading-[1.1]">
                Get Your <span className="text-primary">Instant Quote</span> In Seconds.
              </h1>
              <p className="text-lg text-gray-500 leading-relaxed max-w-xl">
                Tell us about your space, and we'll provide an immediate estimate. No hidden fees, no surprise charges—just honest, upfront pricing.
              </p>
            </div>
          </ScrollReveal>

          <div className="space-y-8">
            <ScrollReveal delay={0.1}>
              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-all">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-xl font-bold text-secondary">Simple Selection</h4>
                  <p className="text-gray-500">Choose your service type and specify the size of your area.</p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 rounded-2xl bg-orange-100 flex items-center justify-center shrink-0 group-hover:bg-orange-500 group-hover:text-white transition-all text-orange-500">
                  <Calculator className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-xl font-bold text-secondary">Real-time Calculation</h4>
                  <p className="text-gray-500">Our smart algorithm calculates the best price based on your needs.</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>

        <div className="flex-1">
          <ScaleReveal delay={0.3}>
            {isSuccess ? (
            <div className="bg-white rounded-[40px] shadow-2xl border border-gray-100 p-12 text-center space-y-6 animate-in zoom-in-95 duration-500">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-3xl font-bold text-secondary">Quote Saved!</h3>
              <p className="text-gray-500 leading-relaxed">
                Your instant quote has been calculated and saved. Would you like to proceed with a booking?
              </p>
              <div className="flex flex-col gap-4">
                <Link href="/booking" className="btn-primary">Proceed to Booking</Link>
                <button onClick={() => setIsSuccess(false)} className="text-gray-400 font-bold hover:text-secondary transition-colors">Recalculate Quote</button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-[40px] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border border-gray-100 p-8 lg:p-12 space-y-10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[100px] -mr-10 -mt-10" />
              
              <div className="space-y-8 relative z-10">
                <div className="space-y-4">
                  <label className="text-xs font-bold text-secondary uppercase tracking-widest">1. Select Service Type</label>
                  <div className="grid grid-cols-2 gap-4">
                    {SERVICE_TYPES.map((type) => (
                      <button 
                        key={type.id} 
                        onClick={() => setSelectedType(type)}
                        className={`flex flex-col items-center gap-4 p-6 rounded-3xl border-2 transition-all text-center ${
                          selectedType.id === type.id 
                            ? "border-primary bg-primary/5 shadow-lg shadow-primary/10" 
                            : "border-gray-100 hover:border-gray-200"
                        }`}
                      >
                        <type.icon className={`w-8 h-8 ${selectedType.id === type.id ? "text-primary" : "text-gray-400"}`} />
                        <span className={`font-bold ${selectedType.id === type.id ? "text-secondary" : "text-gray-500"}`}>{type.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <label className="text-xs font-bold text-secondary uppercase tracking-widest">2. Area Size (Sq Ft)</label>
                    <span className="text-2xl font-bold text-primary">{areaSize.toLocaleString()} <span className="text-sm text-gray-400">sq ft</span></span>
                  </div>
                  <input 
                    type="range" 
                    min="500" 
                    max="10000" 
                    step="100" 
                    value={areaSize}
                    onChange={(e) => setAreaSize(parseInt(e.target.value))}
                    className="w-full h-3 bg-gray-100 rounded-full appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    <span>500 sq ft</span>
                    <span>10,000 sq ft</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-xs font-bold text-secondary uppercase tracking-widest">3. Cleaning Frequency</label>
                  <div className="flex flex-wrap gap-3">
                    {FREQUENCIES.map((freq) => (
                      <button 
                        key={freq.id} 
                        onClick={() => setSelectedFrequency(freq)}
                        className={`px-6 py-3 rounded-full border-2 font-bold transition-all text-sm ${
                          selectedFrequency.id === freq.id 
                            ? "border-primary bg-primary text-white shadow-lg shadow-primary/20" 
                            : "border-gray-100 text-gray-500 hover:border-gray-200"
                        }`}
                      >
                        {freq.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-10 border-t border-gray-100 space-y-6 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">Estimated Total</span>
                    <p className="text-xs text-primary font-bold">Includes all taxes & fees</p>
                  </div>
                  <span className="text-5xl font-bold text-secondary">${calculateTotal()}</span>
                </div>
                <button 
                  disabled={isSubmitting}
                  onClick={handleBookNow}
                  className="w-full btn-primary py-6 text-xl font-bold shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
                >
                  {isSubmitting ? 'Calculating...' : 'Book This Cleaning Now'}
                </button>
                <p className="text-center text-xs text-gray-400 font-bold uppercase tracking-widest">
                  No credit card required to get a quote.
                </p>
              </div>
            </div>
          )}
          </ScaleReveal>
        </div>
      </div>
    </div>
  );
}
