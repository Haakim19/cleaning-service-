"use client";

import { useState } from "react";
import { CheckCircle2, Star, Search, Filter, ArrowRight } from "lucide-react";
import Link from "next/link";
import { ScrollReveal, ScaleReveal } from "@/components/Animations";

// ... (SERVICES and CATEGORIES remain same)
const SERVICES = [
  {
    id: 1,
    category: "Residential Cleaning",
    title: "Standard House Cleaning",
    rating: "4.8",
    reviews: "2.4k",
    price: 80,
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6958?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 2,
    category: "Commercial Cleaning",
    title: "Deep Office Sanitization",
    rating: "4.9",
    reviews: "1.2k",
    price: 150,
    image: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 3,
    category: "Deep Cleaning",
    title: "Eco-Friendly Deep Clean",
    rating: "5.0",
    reviews: "850",
    price: 120,
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 4,
    category: "Move-in/Move-out",
    title: "End of Lease Cleaning",
    rating: "4.7",
    reviews: "1.8k",
    price: 200,
    image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 5,
    category: "Specialized Services",
    title: "Post-Construction Clean",
    rating: "4.6",
    reviews: "420",
    price: 350,
    image: "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 6,
    category: "Commercial Cleaning",
    title: "Industrial Facility Care",
    rating: "4.9",
    reviews: "930",
    price: 500,
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6958?auto=format&fit=crop&q=80&w=400",
  },
];

const CATEGORIES = [
  "All Services",
  "Residential Cleaning",
  "Commercial Cleaning",
  "Deep Cleaning",
  "Move-in/Move-out",
  "Specialized Services",
];

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState("All Services");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredServices = SERVICES.filter((service) => {
    const matchesCategory = activeCategory === "All Services" || service.category === activeCategory;
    const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          service.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-32">
      <ScrollReveal>
        <div className="space-y-4 mb-16 text-center lg:text-left">
          <p className="text-primary font-bold tracking-widest uppercase text-sm">Our Packages</p>
          <h1 className="text-4xl lg:text-7xl font-bold text-secondary tracking-tight">
            Our Services – Professional <br /> Solutions for Every Space.
          </h1>
        </div>
      </ScrollReveal>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar */}
        <aside className="w-full lg:w-80 shrink-0 space-y-10">
          <ScrollReveal delay={0.1}>
            <div className="space-y-6">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <Filter className="w-5 h-5 text-primary" /> Categories
              </h3>
              <div className="space-y-2">
                {CATEGORIES.map((cat) => (
                  <button 
                    key={cat} 
                    onClick={() => setActiveCategory(cat)}
                    className={`w-full flex items-center justify-between p-4 rounded-xl text-left transition-all ${
                      activeCategory === cat ? "bg-primary text-white shadow-lg shadow-primary/20" : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className={`w-5 h-5 ${activeCategory === cat ? "text-white" : "text-primary"}`} />
                      <span className="font-medium">{cat}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="bg-primary/10 p-8 rounded-3xl space-y-6">
              <h3 className="text-xl font-bold text-secondary">Need Custom Plan?</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                We provide tailored solutions for your unique cleaning needs. Get a quote today!
              </p>
              <Link href="/quote" className="btn-primary block text-center">Get Custom Quote</Link>
            </div>
          </ScrollReveal>
        </aside>

        {/* Main Grid */}
        <div className="flex-1 space-y-10">
          <ScrollReveal delay={0.1}>
            <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
              <div className="relative w-full md:max-w-md group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-primary transition-colors" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for a service..." 
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                />
              </div>
              <p className="text-gray-500 font-medium">Showing {filteredServices.length} results</p>
            </div>
          </ScrollReveal>

          {filteredServices.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredServices.map((service, i) => (
                <ScrollReveal key={service.id} delay={i * 0.1}>
                  <div className="card group hover:shadow-2xl transition-all duration-300">
                    <div className="aspect-[16/10] overflow-hidden relative">
                      <img 
                        src={service.image} 
                        alt={service.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="px-4 py-1.5 bg-white/90 backdrop-blur-md rounded-full text-xs font-bold text-primary shadow-sm uppercase tracking-wider">
                          {service.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-8 space-y-6">
                      <div className="space-y-2">
                        <h3 className="text-xl font-bold text-secondary group-hover:text-primary transition-colors">
                          {service.title}
                        </h3>
                        <div className="flex items-center gap-2 text-sm">
                          <div className="flex items-center text-orange-400">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className={`w-4 h-4 fill-current ${i === 4 ? "opacity-30" : ""}`} />
                            ))}
                          </div>
                          <span className="text-gray-500 font-medium">({service.rating}/5.0 Ratings)</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                        <div className="flex flex-col">
                          <span className="text-xs text-gray-400 font-bold uppercase tracking-widest">Starts from</span>
                          <span className="text-2xl font-bold text-primary">${service.price}</span>
                        </div>
                        <Link href="/booking" className="flex items-center gap-2 font-bold text-secondary hover:text-primary transition-colors uppercase tracking-widest text-xs group/btn">
                          Enroll Now <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <ScrollReveal>
              <div className="text-center py-20 bg-gray-50 rounded-[40px] border border-dashed border-gray-200">
                <p className="text-gray-400 font-medium">No services found matching your criteria.</p>
                <button 
                  onClick={() => { setActiveCategory("All Services"); setSearchQuery(""); }}
                  className="mt-4 text-primary font-bold hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            </ScrollReveal>
          )}
        </div>
      </div>
    </div>
  );
}
