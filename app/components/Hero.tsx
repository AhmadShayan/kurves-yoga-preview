"use client";
import { motion } from "framer-motion";
import { Star, MapPin, ArrowDown } from "lucide-react";
import { business } from "../data";

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen overflow-hidden">
      {/* Dynamic bg image with Ken Burns slow zoom */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center animate-ken-burns"
          style={{ backgroundImage: "url(/photos/hero.jpg)" }}
        />
        {/* Layered gradient overlays for depth + readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/60 via-charcoal/30 to-charcoal/85" />
        <div className="absolute inset-0 bg-gradient-to-tr from-sage-900/60 via-transparent to-rose/20 mix-blend-multiply" />
      </div>

      {/* Floating decorative blobs */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.35 }}
        transition={{ duration: 2 }}
        className="absolute top-1/4 -left-20 w-[340px] h-[340px] bg-sage-300/40 rounded-full blur-[120px] animate-float"
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ duration: 2, delay: 0.5 }}
        className="absolute bottom-1/4 -right-20 w-[380px] h-[380px] bg-rose/50 rounded-full blur-[140px] animate-float"
        style={{ animationDelay: "2s" }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 min-h-screen flex flex-col justify-center pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
          className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 w-fit"
        >
          <span className="w-2 h-2 rounded-full bg-sage-300 animate-pulse" />
          <span className="text-cream/90 text-xs tracking-[0.2em] uppercase font-medium">
            Model Town • Lahore
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          className="mt-6 font-display text-5xl sm:text-6xl lg:text-8xl font-medium text-cream leading-[0.95] max-w-4xl"
        >
          Find your <em className="italic text-rose font-normal">stillness.</em>
          <br />
          Flow with your <em className="italic text-sage-200 font-normal">breath.</em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7 }}
          className="mt-8 text-cream/85 text-lg sm:text-xl max-w-xl leading-relaxed font-light"
        >
          Kurves Yoga & Fitness is a calm, welcoming studio in the heart of
          Model Town — traditional yoga, modern movement, and mindful strength.
          Every body is welcome.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9 }}
          className="mt-10 flex flex-wrap items-center gap-5"
        >
          <a
            href="#contact"
            className="group inline-flex items-center gap-3 bg-cream text-sage-900 px-8 py-4 rounded-full font-medium shadow-2xl shadow-black/20 hover:bg-rose hover:text-cream transition-all duration-300"
          >
            Book Your First Class
            <span className="w-1.5 h-1.5 rounded-full bg-sage-700 group-hover:bg-cream transition" />
          </a>
          <a
            href="#services"
            className="inline-flex items-center gap-2 text-cream border border-cream/40 hover:border-cream backdrop-blur-sm px-7 py-4 rounded-full font-medium transition"
          >
            Explore Classes
          </a>
        </motion.div>

        {/* Social proof strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.1 }}
          className="mt-14 flex flex-wrap items-center gap-6 sm:gap-10"
        >
          <div className="flex items-center gap-3">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} className="fill-rose text-rose" />
              ))}
            </div>
            <div className="text-cream">
              <div className="font-semibold text-lg leading-none">
                {business.rating} out of 5
              </div>
              <div className="text-xs text-cream/70 mt-1">
                {business.reviewCount} Google reviews
              </div>
            </div>
          </div>
          <div className="hidden sm:block w-px h-10 bg-cream/30" />
          <div className="flex items-center gap-2 text-cream/90">
            <MapPin size={18} />
            <span className="text-sm">{business.address}</span>
          </div>
        </motion.div>

        {/* Scroll cue */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-cream/70 hover:text-cream"
        >
          <span className="text-[10px] uppercase tracking-[0.25em]">Scroll</span>
          <ArrowDown size={18} className="animate-bounce" />
        </motion.a>
      </div>
    </section>
  );
}
