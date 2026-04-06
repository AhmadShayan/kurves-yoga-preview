"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { business } from "../data";

const links = [
  { href: "#about",    label: "About" },
  { href: "#services", label: "Classes" },
  { href: "#gallery",  label: "Studio" },
  { href: "#reviews",  label: "Reviews" },
  { href: "#contact",  label: "Visit Us" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-cream/85 backdrop-blur-xl border-b border-sage-200/60 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between py-5">
        {/* Logo */}
        <a href="#top" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sage-400 to-sage-700 flex items-center justify-center shadow-md">
            <span className="font-display text-cream text-xl font-semibold">K</span>
          </div>
          <div className="leading-tight">
            <div
              className={`font-display text-xl font-semibold transition-colors ${
                scrolled ? "text-sage-800" : "text-cream"
              }`}
            >
              Kurves
            </div>
            <div
              className={`text-[10px] uppercase tracking-[0.2em] transition-colors ${
                scrolled ? "text-sage-600" : "text-cream/80"
              }`}
            >
              Yoga & Fitness
            </div>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-9">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-sm tracking-wide font-medium transition-colors hover:text-rose ${
                scrolled ? "text-sage-800" : "text-cream"
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href={`tel:${business.phoneIntl}`}
            className="inline-flex items-center gap-2 bg-sage-700 hover:bg-sage-800 text-cream px-5 py-2.5 rounded-full text-sm font-medium shadow-md shadow-sage-900/20 transition"
          >
            <Phone size={15} />
            Book a Class
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          className={`md:hidden p-2 ${scrolled ? "text-sage-800" : "text-cream"}`}
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          className="md:hidden bg-cream border-t border-sage-200/60 overflow-hidden"
        >
          <div className="flex flex-col px-6 py-6 gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-sage-800 font-medium py-2 border-b border-sage-100"
              >
                {l.label}
              </a>
            ))}
            <a
              href={`tel:${business.phoneIntl}`}
              className="bg-sage-700 text-cream text-center py-3 rounded-full font-medium mt-2"
            >
              Call {business.phone}
            </a>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
