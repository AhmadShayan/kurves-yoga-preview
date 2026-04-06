"use client";
import { motion } from "framer-motion";
import { Flower2, Heart, Users, Sunrise } from "lucide-react";

const principles = [
  { icon: Flower2,  title: "Traditional roots", desc: "Authentic asana and pranayama taught with patience and precision." },
  { icon: Heart,    title: "Every body welcome", desc: "Beginners, advanced, pregnant, healing — we meet you where you are." },
  { icon: Users,    title: "Small-group classes", desc: "Intimate sessions so your teacher actually sees you." },
  { icon: Sunrise,  title: "Sunrise to sunset", desc: "Early-morning flow to evening restoratives — find your hour." },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 bg-cream overflow-hidden">
      {/* Decorative sage circle */}
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-sage-100" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-center">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9 }}
          className="relative"
        >
          <div className="absolute -inset-4 bg-sage-300/30 rounded-[2rem] blur-2xl" />
          <div
            className="relative h-[560px] rounded-[2rem] bg-cover bg-center shadow-2xl"
            style={{ backgroundImage: "url(/photos/about.jpg)" }}
          />
          {/* Floating rating card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="absolute -bottom-8 -right-6 glass rounded-2xl px-6 py-5 shadow-xl"
          >
            <div className="text-4xl font-display font-semibold text-sage-800">4.9★</div>
            <div className="text-xs text-sage-700 mt-1">Loved by 205 students</div>
          </motion.div>
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, delay: 0.1 }}
        >
          <div className="text-xs uppercase tracking-[0.25em] text-rose font-semibold">
            About Kurves
          </div>
          <h2 className="mt-4 font-display text-5xl lg:text-6xl font-medium text-sage-900 leading-[1.05]">
            A quiet corner of Model Town, devoted to your practice.
          </h2>
          <p className="mt-6 text-sage-800/80 text-lg leading-relaxed">
            For years, we&apos;ve been Lahore&apos;s calm escape — a studio where
            the pace slows, the breath deepens, and the body remembers how to
            move with ease. Whether you&apos;re rolling out your mat for the
            first time or refining a lifelong practice, Kurves is built around
            <em> you</em>.
          </p>

          <div className="mt-10 grid sm:grid-cols-2 gap-5">
            {principles.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="flex gap-4 p-5 rounded-2xl border border-sage-100 hover:border-sage-300 hover:bg-white transition"
              >
                <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-sage-100 text-sage-700 flex items-center justify-center">
                  <p.icon size={20} />
                </div>
                <div>
                  <div className="font-display text-xl font-semibold text-sage-900">{p.title}</div>
                  <div className="text-sm text-sage-700/80 mt-1 leading-relaxed">{p.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
