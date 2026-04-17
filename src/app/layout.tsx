"use client";

import { useState, useEffect } from "react";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Search, UserCircle2, Phone, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");
  const isEmployee = pathname.startsWith("/employee");
  const isDashboard = isAdmin || isEmployee;

  useEffect(() => {
    const timer = setTimeout(() => setIsInitialLoad(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} ${isInitialLoad ? "overflow-hidden" : ""}`}>
        <AnimatePresence mode="wait">
          {isInitialLoad && (
            <motion.div
              key="initial-load"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="fixed inset-0 bg-secondary z-[100] flex flex-col items-center justify-center text-white"
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="flex items-center gap-3 mb-8"
              >
                <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center">
                  <div className="w-6 h-6 bg-white rounded-md" />
                </div>
                <span className="text-4xl font-bold tracking-tight">HealthClean</span>
              </motion.div>
              <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "0%" }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                  className="w-full h-full bg-primary"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {isLoading && !isInitialLoad && (
            <motion.div
              key="loading-bar"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="fixed top-0 left-0 right-0 h-1 bg-primary z-[60] origin-left"
            />
          )}
        </AnimatePresence>

        {!isDashboard && (
          <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
            isScrolled ? "bg-white/90 backdrop-blur-md border-b border-gray-100 h-20" : "bg-transparent h-24"
          }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
              <div className="flex justify-between items-center h-full">
                <div className="flex items-center gap-12">
                  <Link href="/" className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                      <div className="w-4 h-4 bg-white rounded-sm" />
                    </div>
                    <span className={`text-2xl font-bold tracking-tight transition-colors ${
                      isScrolled ? "text-secondary" : "text-secondary"
                    }`}>HealthClean</span>
                  </Link>
                  <div className="hidden md:flex items-center gap-8 text-gray-600 font-medium">
                    <Link href="/" className="hover:text-primary transition-colors">Home</Link>
                    <Link href="/services" className="hover:text-primary transition-colors">Services</Link>
                    <Link href="/about" className="hover:text-primary transition-colors">About Us</Link>
                    <Link href="/quote" className="hover:text-primary transition-colors">Instant Quote</Link>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <button className="p-2 text-gray-600 hover:text-primary transition-colors">
                    <Search className="w-5 h-5" />
                  </button>
                  <Link href="/booking" className="hidden lg:flex items-center gap-2 bg-secondary text-white px-6 py-2.5 rounded-full font-medium hover:bg-opacity-90 transition-all">
                    Join Us <UserCircle2 className="w-4 h-4" />
                  </Link>
                  <button 
                    className="md:hidden p-2 text-gray-600"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                  >
                    {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
              {isMenuOpen && (
                <motion.div 
                  initial={{ opacity: 0, x: "100%" }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: "100%" }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  className="fixed inset-0 bg-white z-40 md:hidden"
                >
                  <div className="flex flex-col h-full p-6 pt-24 space-y-8">
                    <Link href="/" onClick={() => setIsMenuOpen(false)} className="text-2xl font-bold text-secondary">Home</Link>
                    <Link href="/services" onClick={() => setIsMenuOpen(false)} className="text-2xl font-bold text-secondary">Services</Link>
                    <Link href="/about" onClick={() => setIsMenuOpen(false)} className="text-2xl font-bold text-secondary">About Us</Link>
                    <Link href="/quote" onClick={() => setIsMenuOpen(false)} className="text-2xl font-bold text-secondary">Instant Quote</Link>
                    <div className="pt-10 border-t border-gray-100">
                      <Link 
                        href="/booking" 
                        onClick={() => setIsMenuOpen(false)}
                        className="flex items-center justify-center gap-2 bg-primary text-white w-full py-4 rounded-full font-bold text-lg"
                      >
                        Join Us <UserCircle2 className="w-5 h-5" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </nav>
        )}
        
        <AnimatePresence mode="wait">
          <motion.main
            key={pathname}
            initial={{ opacity: 0, y: 10, filter: "blur(4px)", scale: 0.99 }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
            exit={{ opacity: 0, y: -10, filter: "blur(4px)", scale: 0.99 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {children}
          </motion.main>
        </AnimatePresence>

        {!isDashboard && (
          <footer className="bg-gray-50 border-t border-gray-100 pt-20 pb-10 mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="col-span-1 md:col-span-1">
                  <Link href="/" className="flex items-center gap-2 mb-6">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                      <div className="w-4 h-4 bg-white rounded-sm" />
                    </div>
                    <span className="text-2xl font-bold text-secondary">HealthClean</span>
                  </Link>
                  <p className="text-gray-500 leading-relaxed">
                    Transforming spaces with eco-friendly cleaning solutions for a healthier lifestyle.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-6">Services</h3>
                  <ul className="space-y-4 text-gray-500">
                    <li><Link href="/services" className="hover:text-primary transition-colors">Residential Cleaning</Link></li>
                    <li><Link href="/services" className="hover:text-primary transition-colors">Office Cleaning</Link></li>
                    <li><Link href="/services" className="hover:text-primary transition-colors">Deep Cleaning</Link></li>
                    <li><Link href="/services" className="hover:text-primary transition-colors">Move-in/Move-out</Link></li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-6">Company</h3>
                  <ul className="space-y-4 text-gray-500">
                    <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
                    <li><Link href="/careers" className="hover:text-primary transition-colors">Careers</Link></li>
                    <li><Link href="/blog" className="hover:text-primary transition-colors">Blog</Link></li>
                    <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-6">Contact</h3>
                  <ul className="space-y-4 text-gray-500">
                    <li className="flex items-center gap-3"><Phone className="w-4 h-4 text-primary" /> +1 (555) 000-0000</li>
                    <li className="text-gray-500">123 Clean St, Hygiene City, HC 12345</li>
                  </ul>
                </div>
              </div>
              <div className="border-t border-gray-200 mt-20 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
                <p className="text-gray-400 text-sm">© 2026 HealthClean. All rights reserved.</p>
                <div className="flex gap-8 text-sm text-gray-400">
                  <Link href="/privacy" className="hover:text-primary">Privacy Policy</Link>
                  <Link href="/terms" className="hover:text-primary">Terms of Service</Link>
                </div>
              </div>
            </div>
          </footer>
        )}
      </body>
    </html>
  );
}
