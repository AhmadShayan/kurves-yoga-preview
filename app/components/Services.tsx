"use client";
import { motion } from "framer-motion";
import { Leaf, Wind, Dumbbell, Moon, Baby, Sparkles } from "lucide-react";

const classes = [
  {
    icon: Leaf,
    name: "Hatha Yoga",
    level: "All Levels",
    desc: "Classic postures, held with intention. The foundation of every practice.",
    accent: "from-sage-400 to-sage-600",
  },
  {
    icon: Wind,
    name: "Vinyasa Flow",
    level: "Intermediate",
    desc: "Move and breathe as one. A dynamic sequence to build heat and grace.",
    accent: "from-sage-500 to-sage-700",
  },
  {
    icon: Sparkles,
    name: "Power Yoga",
    level: "Advanced",
    desc: "Strength meets stillness. Deep work for those who crave challenge.",
    accent: "from-rose to-sage-700",
  },
  {
    icon: Moon,
    name: "Yin & Restorative",
    level: "All Levels",
    desc: "Long, supported holds. Let your nervous system exhale.",
    accent: "from-sage-300 to-sage-500",
  },
  {
    icon: Baby,
    name: "Prenatal Yoga",
    level: "Expecting Mothers",
    desc: "A safe, nurturing practice to honour the changes in your body.",
    accent: "from-rose to-sage-500",
  },
  {
    icon: Dumbbell,
    name: "Mindful Fitness",
    level: "All Levels",
    desc: "Functional strength training, taught with yogic awareness.",
    accent: "from-sage-600 to-charcoal",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-28 bg-gradient-to-b from-cream to-sand overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <div className="text-xs uppercase tracking-[0.25em] text-rose font-semibold">
            Our Classes
          </div>
          <h2 className="mt-4 font-display text-5xl lg:text-6xl font-medium text-sage-900 leading-[1.05]">
            Six ways to come home to yourself.
          </h2>
          <p className="mt-5 text-sage-800/80 text-lg leading-relaxed">
            From gentle beginner flows to deep power sessions — every class is
            taught in small groups, at a pace that honours your body.
          </p>
        </motion.div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {classes.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-3xl bg-white p-8 shadow-sm hover:shadow-xl border border-sage-100 transition-all duration-500"
            >
              {/* Accent corner gradient */}
              <div
                className={`absolute -top-16 -right-16 w-40 h-40 rounded-full bg-gradient-to-br ${c.accent} opacity-10 group-hover:opacity-20 transition-opacity duration-500`}
              />
              <div
                className={`relative inline-flex w-14 h-14 rounded-2xl bg-gradient-to-br ${c.accent} text-cream items-center justify-center shadow-lg`}
              >
                <c.icon size={24} />
              </div>
              <div className="relative mt-6">
                <div className="text-[10px] uppercase tracking-[0.2em] text-rose font-semibold">
                  {c.level}
                </div>
                <h3 className="mt-2 font-display text-3xl font-semibold text-sage-900">
                  {c.name}
                </h3>
                <p className="mt-3 text-sage-700/80 leading-relaxed">{c.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
